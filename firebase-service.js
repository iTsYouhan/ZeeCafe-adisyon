import { firebaseApp } from "./firebase-config.js";
import {
  getFirestore,
  doc,
  onSnapshot,
  setDoc,
  enableIndexedDbPersistence,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let db = null;
let syncRef = null;
let cloudReady = false;
let applyingRemote = false;
let pendingPayload = null;
let writeTimer = null;

function emitSyncStatus(status, detail = "") {
  try {
    window.dispatchEvent(new CustomEvent("zeecafe-sync", { detail: { status, detail } }));
  } catch {}
  console.log(`[ZeeCafe] sync: ${status}`, detail || "");
}

function payloadWeight(payload) {
  const s = payload?.state;
  if (!s) return 0;
  return (s.tables || []).reduce((a,t)=>a + Number(t.items?.length || 0), 0)
    + (s.packages || []).reduce((a,p)=>a + Number(p.items?.length || 0), 0)
    + Number(s.history?.length || 0)
    + Number(s.todaysPayments?.length || 0)
    + Number(s.cashouts?.length || 0);
}

try {
  db = getFirestore(firebaseApp);
  enableIndexedDbPersistence(db).catch(() => {
    // Persistence may fail on multi-tab/mobile browsers. Realtime still works.
  });
  syncRef = doc(db, "adisyon", "live");
  cloudReady = true;
  emitSyncStatus("ready");
} catch (error) {
  console.warn("[ZeeCafe] Firestore init failed:", error);
  emitSyncStatus("disabled", error?.message || "init failed");
}

export function initCloudSync({ onRemote, getLocal }) {
  if (!cloudReady || !syncRef) {
    console.warn("[ZeeCafe] Cloud sync disabled");
    return;
  }

  onSnapshot(syncRef, async (snap) => {
    if (!snap.exists()) {
      const local = getLocal?.();
      // Only seed a brand new server if this browser has actual data.
      // Empty browsers must not create an empty shared state.
      if (payloadWeight(local) > 0) {
        applyingRemote = true;
        try {
          await setDoc(syncRef, local, { merge: false });
          emitSyncStatus("seeded", local?.state?.meta?.updatedAt || "");
        } finally {
          applyingRemote = false;
        }
      } else {
        emitSyncStatus("empty-server");
      }
      return;
    }

    const payload = snap.data();
    if (!payload?.state?.tables?.length) {
      emitSyncStatus("ignored-invalid-server");
      return;
    }

    // v49 rule: Firebase is the source of truth.
    // Every valid server snapshot is applied to every device.
    applyingRemote = true;
    try {
      emitSyncStatus("received", payload?.state?.meta?.updatedAt || "");
      onRemote?.(payload);
    } finally {
      applyingRemote = false;
    }
  }, (error) => {
    console.error("[ZeeCafe] onSnapshot error:", error);
    emitSyncStatus("error", error?.message || "snapshot error");
  });
}

export function queueCloudSnapshot(payload, { force = false } = {}) {
  if (!cloudReady || !syncRef || !payload) return;

  // If we're currently applying a server snapshot, don't echo it back.
  if (applyingRemote && !force) return;

  // Never write a completely empty browser state over the server.
  if (payloadWeight(payload) <= 0) {
    emitSyncStatus("skip-empty-write");
    return;
  }

  pendingPayload = payload;
  clearTimeout(writeTimer);
  writeTimer = setTimeout(() => {
    const toSend = pendingPayload;
    pendingPayload = null;
    if (!toSend || payloadWeight(toSend) <= 0) return;
    const updatedAt = toSend?.state?.meta?.updatedAt || new Date().toISOString();

    setDoc(syncRef, toSend, { merge: false })
      .then(() => emitSyncStatus("sent", updatedAt))
      .catch((error) => {
        console.error("[ZeeCafe] Cloud sync write failed:", error);
        emitSyncStatus("write-error", error?.message || "write failed");
      });
  }, force ? 0 : 80);
}

export function pushCloudSnapshot(payload) {
  queueCloudSnapshot(payload);
}
