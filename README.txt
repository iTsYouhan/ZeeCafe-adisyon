Zee Cafe Adisyon - Firebase Realtime Hazır Sürüm

Ne eklendi:
- Firestore canlı senkronizasyon
- Ağ kesilirse local çalışma devam eder
- Yazmalar debounce ile gönderilir
- Çok sekmede IndexedDB persistence denenir

Senin yapman gerekenler:
1) Firebase Console > Firestore Database aç
2) firestore.rules.txt içindeki kuralları test için yapıştır
3) Hosting veya Vercel ile projeyi yayınla
4) En az 2 cihazdan açıp test et

Notlar:
- Canlı veri: adisyon/live dokümanına yazılır
- Menü hâlâ örnek verilerle geliyor
- Rules şu an test içindir; satıştan sonra güvenli rules yazılmalı


v12: Firebase config updated to project zeecafe-adisyon-22a69.
