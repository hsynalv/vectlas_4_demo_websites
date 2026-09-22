import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Arrow,
  DemoDock,
  Photo,
  RequestForm,
} from "../components/showcase/Shared.jsx";

const visitReasons = [
  [
    "Bir kontrol zamanı",
    "Uzun zaman olduysa, buradan başlayalım.",
    "Aklınızda belirli bir işlem olması gerekmiyor. Günlük bakımınızı, sorularınızı ve son kontrolünüzden bu yana değişenleri konuşabiliriz.",
  ],
  [
    "Gülüşümle ilgili bir fikrim var",
    "Önce hayalinizdekini dinleyelim.",
    "Bir renk, küçük bir ayrıntı ya da yalnızca bir merak. Ne istediğinizi anlamak ve mevcut diş yapınızla birlikte değerlendirmek için zaman ayırırız.",
  ],
  [
    "Biraz çekiniyorum",
    "Bunu söyleyebilmeniz iyi bir başlangıç.",
    "İlk görüşmede sizi endişelendiren şeyleri paylaşabilirsiniz. Neler yapılacağını açıklamak, sorularınıza yanıt vermek ve görüşmenin temposunu birlikte belirlemek isteriz.",
  ],
];
function ConceptFooter({ name }) {
  return (
    <footer className="concept-footer">
      <span>{name} · Atakum, Samsun</span>
      <p>
        Vectlas tarafından hazırlanmış örnek marka ve site. Kişiler ve görseller
        temsilidir.
      </p>
      <Link to="/">
        Tüm tasarımlar <Arrow />
      </Link>
    </footer>
  );
}

export function Mola() {
  const [reason, setReason] = useState(0);
  return (
    <div className="character-site mola">
      <a className="skip-link" href="#mola-main">
        İçeriğe geç
      </a>
      <header className="mola-nav">
        <Link
          className="mola-logo"
          to="/demo/dental-boutique"
          aria-label="Mola Dental ana sayfa"
        >
          mola<span>dental</span>
        </Link>
        <nav aria-label="Ana menü">
          <a href="#mola-hikaye">Bizim mola</a>
          <a href="#mola-bakim">Size göre</a>
          <a className="mola-nav-cta" href="#mola-randevu">
            Tanışalım <Arrow diagonal />
          </a>
        </nav>
      </header>
      <main id="mola-main">
        <section className="mola-opening">
          <div className="mola-opening-label">
            <span>HAYATIN İÇİNDE BİR DİŞ KLİNİĞİ</span>
            <span>ATAKUM / SAMSUN</span>
          </div>
          <h1>
            Gül biraz<span>.</span>
          </h1>
          <div className="mola-collage">
            <div className="mola-note">
              <p>
                Gün biraz yoğun.
                <br />
                Kendinize bir
                <br />
                <em>mola verin.</em>
              </p>
              <a href="#mola-randevu" aria-label="Tanışma randevusuna git">
                <Arrow diagonal />
              </a>
            </div>
            <Photo
              src="mola-smile"
              alt="Gün ışığında içtenlikle gülümseyen temsili kişi"
              eager
            />
            <div className="mola-sticker">
              Olduğunuz
              <br />
              gibi gelin.<span aria-hidden="true">☺</span>
            </div>
          </div>
          <div className="mola-opening-bottom">
            <span>DİŞ HEKİMLİĞİ, BİRAZ DA İYİ HİSSETMEK.</span>
            <p>
              Sorularınıza yer açan, sizi acele ettirmeyen
              <br />
              bir klinik deneyimiyle tanışın.
            </p>
          </div>
        </section>
        <section className="mola-story" id="mola-hikaye">
          <span className="mola-small">MERHABA, BİZ MOLA.</span>
          <h2>
            Bir diş kliniğinden
            <br />
            beklediğiniz özen.
            <br />
            <em>Beklemediğiniz rahatlık.</em>
          </h2>
          <div>
            <span className="mola-smile-mark" aria-hidden="true">
              ◡
            </span>
            <p>
              Kapıdan girerken aklınızda ne varsa, konuşmaya oradan
              başlayabiliriz. Uzun süredir ertelenen bir kontrol de olur,
              “Sadece bir şey soracaktım” da.
            </p>
            <p>
              Bizim için iyi bir görüşme; sizi dinlemek, seçenekleri anlaşılır
              anlatmak ve bir sonraki adımı birlikte belirlemek demek.
            </p>
          </div>
        </section>
        <section className="mola-reasons" id="mola-bakim">
          <div className="mola-reasons-title">
            <span className="mola-small">BUGÜN SİZİ BURAYA GETİREN NE?</span>
            <h2>
              Herkesin
              <br />
              molası başka.
            </h2>
            <p>Size yakın gelen başlığı seçin.</p>
          </div>
          <div className="mola-reason-content">
            <div
              className="mola-reason-buttons"
              role="group"
              aria-label="Ziyaret nedeniniz"
            >
              {visitReasons.map(([label], i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={reason === i}
                  onClick={() => setReason(i)}
                >
                  {label}
                  <span aria-hidden="true">{reason === i ? "−" : "+"}</span>
                </button>
              ))}
            </div>
            <div className="mola-reason-answer" aria-live="polite">
              <h3>{visitReasons[reason][1]}</h3>
              <p>{visitReasons[reason][2]}</p>
              <a href="#mola-randevu">
                Bunu konuşalım <Arrow />
              </a>
            </div>
          </div>
        </section>
        <section className="mola-care">
          <div className="mola-care-picture">
            <Photo
              src="dental"
              alt="Şeffaf plak kullanımına ait temsili yakın plan"
            />
            <span>GÜNLÜK HAYATINIZA YER AÇAN BAKIM.</span>
          </div>
          <div>
            <span className="mola-small">NELERİ KONUŞABİLİRİZ?</span>
            <h2>
              Küçük sorular.
              <br />
              Özenli cevaplar.
            </h2>
            {[
              [
                "Kontrol & günlük bakım",
                "Ağız sağlığınızın bugünkü durumunu ve bakım alışkanlıklarınızı birlikte değerlendirelim.",
              ],
              [
                "Gülüş & estetik",
                "Renk ve form beklentinizi, size ait ifadeyi koruyarak konuşalım.",
              ],
              [
                "Şeffaf plak & implant",
                "Uygunluğun değerlendirilmesi, seçenekler ve süreç hakkındaki sorularınızla başlayalım.",
              ],
            ].map(([t, p]) => (
              <details key={t}>
                <summary>
                  {t}
                  <span>↗</span>
                </summary>
                <p>{p}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="mola-booking" id="mola-randevu">
          <div>
            <span className="mola-small">TAKVİMİNİZDE KENDİNİZE YER AÇIN.</span>
            <h2>
              Bir kahve arası.
              <br />
              Bir yürüyüş sonrası.
              <br />
              <em>Bir tanışma.</em>
            </h2>
            <p>
              Size uygun zaman aralığını seçin.
              <br />
              İlk görüşmede nereden başlayacağımızı birlikte bulalım.
            </p>
            <span className="mola-location">Atakum, Samsun · Randevu ile</span>
          </div>
          <div className="mola-form">
            <h3>Size bir mola ayıralım.</h3>
            <RequestForm />
          </div>
        </section>
      </main>
      <ConceptFooter name="Mola Dental" />
      <DemoDock />
    </div>
  );
}

const practiceNotes = [
  [
    "Aile ve özel yaşam",
    "Kişisel bir konuyu, kişisel bir dikkatle.",
    "Aile ilişkilerine dair bir hukuki konuyu konuşurken yalnızca belgeleri değil, sizin için önemli olan noktaları da dinlerim. İlk görüşmede mevcut durumu ve değerlendirme kapsamını netleştiririz.",
  ],
  [
    "İş ilişkileri",
    "Çalışma hayatındaki sorularınıza yer.",
    "İş ilişkisine dair sözleşme, yazışma ve mevcut bilgileri birlikte ele alırız. Önceliğinizi anlamak, görüşmenin başlangıç noktasıdır.",
  ],
  [
    "Sözleşmeler ve kira",
    "İmzadan önce de, sonrasında da.",
    "Bir belgenin arkasındaki ilişkiyi anlamak isterim. Görüşmeye sözleşmenin kapsamını, tarafların beklentilerini ve sizin sorularınızı konuşarak başlarız.",
  ],
];
export function Deniz() {
  const [open, setOpen] = useState(false);
  return (
    <div className="character-site deniz">
      <a className="skip-link" href="#deniz-main">
        İçeriğe geç
      </a>
      <aside className="deniz-sidebar">
        <Link
          to="/demo/lawyer-personal"
          className="deniz-monogram"
          aria-label="Deniz Soyer ana sayfa"
        >
          ds<span>AV. DENİZ SOYER</span>
        </Link>
        <button
          className="deniz-menu-toggle"
          aria-expanded={open}
          aria-controls="deniz-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Kapat −" : "Menü +"}
        </button>
        <nav
          id="deniz-nav"
          className={open ? "is-open" : ""}
          aria-label="Ana menü"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          {[
            ["Tanışalım", "#deniz-tanisma"],
            ["Çalışma alanları", "#deniz-alanlar"],
            ["İlk görüşme", "#deniz-gorusme"],
            ["İletişim", "#deniz-iletisim"],
          ].map(([t, h]) => (
            <a href={h} key={h} onClick={() => setOpen(false)}>
              {t}
            </a>
          ))}
        </nav>
        <span className="deniz-sidebar-bottom">
          HUKUK & DANIŞMANLIK
          <br />
          ATAKUM, SAMSUN
        </span>
      </aside>
      <main id="deniz-main">
        <section className="deniz-opening" id="deniz-tanisma">
          <div className="deniz-topline">
            <span>HER ŞEY BİR KONUŞMAYLA BAŞLAR.</span>
            <a href="#deniz-iletisim">Görüşme talebi ↗</a>
          </div>
          <div className="deniz-title">
            <p>Avukat</p>
            <h1>Deniz Soyer</h1>
          </div>
          <figure className="deniz-portrait">
            <Photo
              src="deniz-portrait"
              alt="Avukat sitesi konsepti için hazırlanmış temsili portre"
              eager
            />
            <figcaption>Örnek avukat kimliği · Temsili portre</figcaption>
          </figure>
          <div className="deniz-introduction">
            <span className="deniz-small">TANIŞTIĞIMIZA MEMNUN OLDUM.</span>
            <h2>
              Dosyanızdan önce,
              <br />
              <em>sizi tanımak isterim.</em>
            </h2>
            <p>
              Hukuki bir konuyla ilk kez karşılaşmak, nereden başlayacağınızı
              bilememek demek olabilir. İlk görüşmeye bütün cevaplarla gelmeniz
              gerekmez.
            </p>
            <p>
              Ben önce dinlemeyi tercih ederim. Neler yaşandığını, sizin için
              neyin önemli olduğunu ve hangi soruların yanıt beklediğini. Sonra
              birlikte, konuyu daha anlaşılır hale getirebiliriz.
            </p>
            <a href="#deniz-gorusme" className="deniz-text-link">
              İlk görüşme nasıl ilerler? <Arrow />
            </a>
          </div>
        </section>
        <section className="deniz-practices" id="deniz-alanlar">
          <div className="deniz-section-label">ÇALIŞMA ALANLARI</div>
          <h2>
            Hayatınıza dokunan
            <br />
            <em>hukuki konular.</em>
          </h2>
          <div className="deniz-folders">
            {practiceNotes.map(([title, subtitle, text]) => (
              <details key={title}>
                <summary>
                  <span>{title}</span>
                  <span aria-hidden="true">+</span>
                </summary>
                <div>
                  <h3>{subtitle}</h3>
                  <p>{text}</p>
                  <a href="#deniz-iletisim">Bu konuda görüşelim ↗</a>
                </div>
              </details>
            ))}
          </div>
        </section>
        <section className="deniz-letter" id="deniz-gorusme">
          <div className="deniz-letter-margin">
            <span>İLK GÖRÜŞMEDEN ÖNCE</span>
            <span aria-hidden="true">D.S.</span>
          </div>
          <article>
            <h2>
              Birlikte çalışmaya
              <br />
              başlamadan önce.
            </h2>
            <p>
              Görüşmenin ilk bölümünü konunuzu dinlemeye ayırırım. Elinizdeki
              belgeler, önemli tarihler ve aklınızdaki sorular, konuşmaya
              başlangıç olabilir.
            </p>
            <p>
              Ardından hangi bilgilere ihtiyaç olduğunu, değerlendirmenin
              kapsamını ve izlenebilecek adımları konuşuruz. Birlikte çalışma
              koşulları da bu görüşmenin bir parçasıdır.
            </p>
            <blockquote>
              Görüşmeden ayrılırken,
              <br />
              <em>bir sonraki adımı bilmenizi isterim.</em>
            </blockquote>
            <p className="deniz-signoff">
              Görüşmek üzere,
              <br />
              <span>Deniz Soyer</span>
            </p>
          </article>
        </section>
        <section className="deniz-contact" id="deniz-iletisim">
          <div>
            <span className="deniz-small">SİZE AYRILMIŞ BİR ZAMAN.</span>
            <h2>Konuşalım.</h2>
            <p>
              Görüşmek istediğiniz konuyu ve size uygun zaman aralığını
              seçebilirsiniz.
            </p>
            <div className="deniz-address">
              Atakum, Samsun
              <br />
              Yüz yüze · Randevu ile
            </div>
          </div>
          <div className="deniz-form">
            <h3>İlk görüşme talebi</h3>
            <RequestForm legal />
          </div>
        </section>
        <ConceptFooter name="Av. Deniz Soyer" />
      </main>
      <DemoDock />
    </div>
  );
}
