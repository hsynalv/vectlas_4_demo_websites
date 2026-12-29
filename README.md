# Vectlas Studio — Web tasarım seçkisi

Atakum'daki diş klinikleri, hukuk büroları, berberler ve petshoplar için on özgün örnek marka ve web deneyimi. Tamamen frontend; backend, gerçek randevu gönderimi veya veri kaydı içermez.

| Tasarım | Kimlik | Sayfalar |
|---|---|---|
| Form Dental | Beyaz / gece mavisi, panoramik mekân ve yatay tedavi keşfi | `/demo/dental-signature` |
| Monogram Legal | Koyu kahve / bakır, tipografik açılış ve seçilebilir çalışma alanları | `/demo/lawyer-signature` |
| Mola Dental | Sıcak turuncu, büyük tipografi, butik fotoğraf kolajı | `/demo/dental-boutique` |
| Av. Deniz Soyer | Bordo / taş, sabit yan menü, kişisel portre ve mektup düzeni | `/demo/lawyer-personal` |
| Liva Dental | Açık mavi, doğal portre, sıcak ve ferah | `/demo/dental-light` |
| NovaDent | Mürdüm / pudra, editoryal tipografi | `/demo/dental-dark`, `/tedaviler`, `/klinik`, `/randevu` |
| Arven Hukuk | Orman yeşili, serif tipografi, kişisel yaklaşım | `/demo/lawyer-classic` |
| Atlas Legal | Kobalt / beyaz, mimari fotoğraf, kurumsal yaklaşım | `/demo/lawyer-modern`, `/alanlar`, `/ekip`, `/iletisim` |
| Kadran Berber | Koyu yeşil / pirinç, hizmet listesi ve sıra talebi | `/demo/barber-kadran` |
| Pati Köşesi | Sarı / turkuaz, evcil dost seçimi | `/demo/pet-pati` |

Yeni üç konsept `src/demos/LocalDemos.jsx` ve `src/styles/local.css` içindedir; görsel kaynakları `public/images/LOCAL-SOURCES.md` dosyasındadır.

Çok sayfalı sitelerin alt yolları ilgili demo köküne eklenir. `/` adresi filtrelenebilir Vectlas tasarım portfolyosudur.

## Çalıştırma

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Aktif kaynaklar

- `src/pages/PanelPage.jsx`: portfolyo ve sektör filtreleri
- `src/demos/ShowcaseDemos.jsx`: dört tasarım ve alt sayfaları
- `src/demos/CharacterDemos.jsx`: Mola ve Deniz Soyer konseptleri; stilleri `src/styles/character.css`
- `src/components/showcase/Shared.jsx`: marka, menü, form, SSS, footer ve gezinme yardımcıları
- `src/styles/`: temel kurallar, marka stilleri, portfolyo ve responsive düzenler
- `public/images/`: yerel olarak sunulan temsili fotoğraflar

Eski demo bileşenleri ve `legacy/` önceki çalışmaları korumak için tutulmuştur; aktif rotalarda kullanılmaz. Three.js bağımlılıkları eski kaynaklar için mevcuttur, yeni sitenin üretim paketine dahil değildir.

## Etkileşimler

- Liva: klavyeyle gezilebilir tedavi sekmeleri; seçilen konuyu randevu formuna aktaran bağlantı
- NovaDent: iki mekânlı klinik galerisi, büyütme penceresi ve ok tuşlarıyla gezinme
- Arven: işaretlenebilir ve sıfırlanabilir ilk görüşme hazırlık listesi
- Atlas: üç çalışma notu ve erişilebilir okuma pencereleri
- Mobil açılır menü, sektör filtresi, açılır hizmet açıklamaları ve SSS
- Ad / telefon / konu doğrulamalı örnek randevu ve görüşme akışı
- Gönderim yerine açıklayıcı önizleme sonucu; bilgi saklanmaz veya herhangi bir sunucuya iletilmez
- Klavye odağı, içeriğe atlama bağlantıları ve azaltılmış hareket desteği
- Sayfa değişiminde başa dönüş; bilinmeyen alt sayfalar için 404 görünümü

İşletme adları ve kişi profilleri açıkça belirtilmiş kurgusal örneklerdir; hasta yorumları, başarı oranları, eğitim veya baro kaydı iddiaları kullanılmaz. Fotoğraflar temsilidir. Ana sayfadaki Vectlas iletişim bilgileri gerçektir.

## Profil ve iletişim eklemeleri

Liva hekim tanıtımı, Atlas ekip profilleri ve Monogram görüşme hazırlığı `TrustDetails.jsx` içindedir. Sekiz demoda mobil Ara / WhatsApp / Randevu veya Görüşme çubuğu bulunur; örnek düğmeler açıklama ve yerel form önizlemesi açar. Ana sayfa sektör kısayolları, tasarım karakteri etiketleri ve Vectlas WhatsApp / e-posta bağlantıları içerir. Tüm demo footer'ları ortak `DemoNotice.jsx` metnini kullanır. Yeni görsellerin tam promptları `public/images/TRUST-GENERATED.md` dosyasındadır.

Yeni etkileşimler `src/components/showcase/Experiences.jsx`, görsel düzenlemeler `src/styles/refinement.css` içindedir. Ek iki mekân görselinin üretim modu ve tam promptları `public/images/POLISH-GENERATED.md` dosyasındadır.

## Görseller

Mola ve Deniz Soyer için üretilen temsili portreler `mola-smile.jpg` ve `deniz-portrait.jpg` dosyalarındadır. Yerleşik image_gen modu ve tam promptlar `public/images/CONCEPTS-GENERATED.md` içinde kayıtlıdır. Deniz Soyer kurgusal bir örnek kimliktir; mesleki geçmiş, baro kaydı veya gerçek kişi iddiası içermez.

Fotoğraflar Unsplash kaynaklıdır ve sayfa yüklemesi sırasında uzaktan istenmez:

- `portrait.jpg`: https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91
- `clinic.jpg`: images.unsplash.com/photo-1629909613654-28e377c37b09
- `dental.jpg`: images.unsplash.com/photo-1609840114035-3c981b782dfe
- `architecture.jpg`: images.unsplash.com/photo-1486406146926-c627a92ad1ab
- `columns.jpg`: images.unsplash.com/photo-1497366754035-f200968a6e72
- `office.jpg`: images.unsplash.com/photo-1497366811353-6870744d04b2

Yazı tipleri: Google Fonts üzerinden DM Sans, Lora ve Manrope. Vercel SPA yönlendirmesi `vercel.json` içinde hazırdır.


## Premium açılışlar

Premium sitelerin alt bölümleri de ayrı bir kompozisyon kullanır (`src/styles/premium-depth.css`): NovaDent'te mürdüm zemin üzerinde kademeli fotoğraflı tedaviler, görsele bindirilmiş galeri açıklaması ve özel tedavi sayfası; Atlas'ta koyu zeminli numaralı hizmet listesi, asimetrik çalışma notları ve ayrı iletişim düzeni bulunur. Standart tasarımların stilleri bu dosya tarafından değiştirilmez.

NovaDent ve Atlas Legal ana sayfaları, görsel üzerine yazılı tam genişlikte hero kullanır. Menü ana sayfada görsel üzerinde, alt sayfalarda normal konumundadır. Portfolyo önizlemeleri aynı düzenleri yansıtır. Bu iki açılış için yerleşik image_gen ile üretilen temsili mekân görsellerinin dosyaları ve tam promptları `public/images/GENERATED.md` içindedir; yukarıdaki Unsplash kaynak listesi diğer fotoğrafları kapsar.

## Yeni premium konseptler

`src/demos/SignatureDemos.jsx` ve `src/styles/signature.css`, Form Dental ve Monogram Legal tasarımlarını içerir. Form panoraması kullanıcı başlatınca hareket eder; azaltılmış hareket tercihini destekler. Tedavi koleksiyonu kaydırma ve ok düğmeleriyle, Monogram alanları klavye destekli sekmelerle çalışır. İki sitede de native dialog içinde örnek görüşme formu bulunur. Görsellerin üretim modu ve tam promptları `public/images/SIGNATURE-GENERATED.md` dosyasındadır.
