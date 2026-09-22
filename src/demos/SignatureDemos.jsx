import { MeetingPreparation } from "../components/showcase/TrustDetails.jsx";
import { demoNotice } from "../components/showcase/DemoNotice.jsx";
import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Arrow,
  DemoDock,
  Photo,
  RequestForm,
} from "../components/showcase/Shared.jsx";

function Appointment({ legal, onClose }) {
  const ref = useRef(null);
  const title = useId();
  useEffect(() => {
    const prior = document.body.style.overflow;
    ref.current.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prior;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="signature-dialog"
      aria-labelledby={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current.close();
      }}
    >
      <div className="signature-dialog-inner">
        <div className="signature-dialog-top">
          <span>{legal ? "MONOGRAM / İLK GÖRÜŞME" : "FORM / İLK ZİYARET"}</span>
          <button
            type="button"
            autoFocus
            onClick={() => ref.current.close()}
            aria-label="Pencereyi kapat"
          >
            Kapat ×
          </button>
        </div>
        <h2 id={title}>
          {legal ? "Konunuzu dinleyelim." : "Size zaman ayıralım."}
        </h2>
        <p>Atakum, Samsun · Randevu ile yüz yüze görüşme</p>
        <RequestForm legal={legal} />
      </div>
    </dialog>
  );
}
function SignatureFooter({ name }) {
  return (
    <footer className="signature-footer">
      <strong>{name}</strong>
      <p>{demoNotice}</p>
      <Link to="/">
        Vectlas Studio <Arrow diagonal />
      </Link>
    </footer>
  );
}

const formTreatments = [
  [
    "Koruyucu bakım",
    "Bugünü anlayın.",
    "Kontroller, günlük ağız bakımı ve size uygun bakım alışkanlıkları. Bir sonraki adımdan önce mevcut durumu birlikte değerlendirelim.",
    "BAKIM",
  ],
  [
    "Gülüş estetiği",
    "İfadenizi koruyun.",
    "Renk, form ve gülüş hattı hakkında ne düşündüğünüzü dinleriz. Seçenekleri dişlerinizin mevcut durumuyla birlikte konuşuruz.",
    "ESTETİK",
  ],
  [
    "Şeffaf plak",
    "Hayatınızla birlikte.",
    "Diş dizilimine dair beklentinizi, günlük rutininizi ve süreçle ilgili sorularınızı aynı görüşmede ele alalım.",
    "UYUM",
  ],
  [
    "İmplant değerlendirmesi",
    "Her aşaması açık.",
    "Eksik dişler için seçenekler, gerekli incelemeler ve tedavi aşamaları. Uygunluğu değerlendirmek için önce tanışalım.",
    "FONKSİYON",
  ],
];
export function FormDental() {
  const [booking, setBooking] = useState(false);
  const [moving, setMoving] = useState(false);
  const rail = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  function updateRail() {
    const el = rail.current;
    if (el)
      setEdge({
        start: el.scrollLeft < 8,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8,
      });
  }
  useEffect(() => {
    const observer = new ResizeObserver(updateRail);
    observer.observe(rail.current);
    return () => observer.disconnect();
  }, []);
  function shift(direction) {
    const el = rail.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollBy({
      left: direction * (el.clientWidth * 0.8),
      behavior: reduce ? "instant" : "smooth",
    });
  }
  return (
    <div className="signature form-dental">
      <a className="skip-link" href="#form-main">
        İçeriğe geç
      </a>
      <header className="form-header">
        <Link
          className="form-wordmark"
          to="/demo/dental-signature"
          aria-label="Form Dental ana sayfa"
        >
          form<span>DENTAL</span>
        </Link>
        <nav aria-label="Ana menü">
          <a href="#form-yaklasim">Yaklaşım</a>
          <a href="#form-tedaviler">Tedaviler</a>
          <button onClick={() => setBooking(true)}>
            Randevu <span>↗</span>
          </button>
        </nav>
      </header>
      <main id="form-main">
        <section className="form-opening">
          <div className="form-meta">
            <span>FORM DENTAL / ATAKUM</span>
            <span>AĞIZ VE DİŞ SAĞLIĞI</span>
          </div>
          <h1>
            Daha çok siz.
            <br />
            <span>Daha az belirsizlik.</span>
          </h1>
          <div className={`form-panorama ${moving ? "is-moving" : ""}`}>
            <Photo
              src="form-clinic"
              alt="Beyaz yüzeyler, metal detaylar ve gece mavisi oturma alanıyla temsili Form Dental kliniği"
              eager
            />
            <div className="form-frame-label">MEKÂN, IŞIK, SAKİNLİK.</div>
            <button
              className="form-motion"
              type="button"
              aria-pressed={moving}
              onClick={() => setMoving(!moving)}
            >
              {moving ? "Hareketi durdur" : "Mekâna yakından bak"}{" "}
              <span aria-hidden="true">{moving ? "Ⅱ" : "↗"}</span>
            </button>
          </div>
          <div className="form-opening-foot">
            <p>
              Diş hekimliğinde iyi bir deneyim,
              <br />
              ne olacağını bilmekle başlar.
            </p>
            <button
              className="form-text-button"
              onClick={() => setBooking(true)}
            >
              İlk görüşmeyi planlayın <Arrow diagonal />
            </button>
            <a
              href="#form-yaklasim"
              className="form-down"
              aria-label="Yaklaşımımızı keşfedin"
            >
              ↓
            </a>
          </div>
        </section>
        <section className="form-approach" id="form-yaklasim">
          <span className="signature-label">YAKLAŞIMIMIZ</span>
          <div>
            <h2>
              Size ait bir ifade.
              <br />
              <span>Birlikte kurulan bir plan.</span>
            </h2>
            <div className="form-approach-copy">
              <p>
                Gülüşünüzde değiştirmek istedikleriniz kadar, korumak
                istedikleriniz de değerli. İlk görüşmeyi sizi ve
                beklentilerinizi anlamaya ayırırız.
              </p>
              <p>
                Muayene sonrasında seçenekleri, aşamaları ve bakım sürecini
                açıkça konuşuruz. Karar vermeden önce sorularınıza yer vardır.
              </p>
            </div>
          </div>
        </section>
        <section className="form-treatments" id="form-tedaviler">
          <div className="form-section-head">
            <div>
              <span className="signature-label">TEDAVİ YAKLAŞIMLARI</span>
              <h2>
                İhtiyacınızın
                <br />
                etrafında şekillenir.
              </h2>
            </div>
            <div className="form-rail-controls">
              <button
                type="button"
                disabled={edge.start}
                onClick={() => shift(-1)}
                aria-label="Önceki tedaviler"
              >
                ←
              </button>
              <button
                type="button"
                disabled={edge.end}
                onClick={() => shift(1)}
                aria-label="Sonraki tedaviler"
              >
                →
              </button>
            </div>
          </div>
          <div
            className="form-treatment-rail"
            ref={rail}
            onScroll={updateRail}
            tabIndex={0}
            role="region"
            aria-label="Yatay tedavi koleksiyonu"
          >
            {formTreatments.map(([title, sub, text, label]) => (
              <article key={title}>
                <span className="signature-label">{label}</span>
                <h3>{title}</h3>
                <strong>{sub}</strong>
                <p>{text}</p>
                <button onClick={() => setBooking(true)}>
                  Birlikte değerlendirelim <Arrow />
                </button>
              </article>
            ))}
          </div>
          <p className="form-scroll-hint">
            Kaydırarak keşfedin veya okları kullanın.
          </p>
        </section>
        <section className="form-visit">
          <div className="form-visit-intro">
            <span className="signature-label">İLK ZİYARETİNİZ</span>
            <h2>
              Bilerek gelin.
              <br />
              <span>Rahatça sorun.</span>
            </h2>
            <p>İlk görüşmede bir tedaviye karar vermiş olmanız gerekmiyor.</p>
          </div>
          <ol>
            {[
              [
                "Tanışma",
                "Beklentilerinizi, sağlık geçmişinizi ve sizi endişelendiren konuları dinleriz.",
              ],
              [
                "Değerlendirme",
                "Muayene bulgularını ve uygun seçenekleri anlaşılır biçimde konuşuruz.",
              ],
              [
                "Planlama",
                "Aşamaları, zamanlamayı ve ücret bilgisini kararınızdan önce netleştiririz.",
              ],
            ].map(([title, text], i) => (
              <li key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="form-finish">
          <span className="signature-label">SİZE AYRILMIŞ BİR ZAMAN</span>
          <h2>
            Buradan
            <br />
            <em>başlayabiliriz.</em>
          </h2>
          <button onClick={() => setBooking(true)}>
            Tanışma randevusu <Arrow diagonal />
          </button>
          <p>Atakum, Samsun · Randevu ile</p>
        </section>
      </main>
      <SignatureFooter name="form dental" />
      <DemoDock />
      {booking && <Appointment onClose={() => setBooking(false)} />}
    </div>
  );
}

const monogramAreas = [
  {
    title: "Şirketler & ortaklıklar",
    line: "Kararların arkasındaki ilişki.",
    text: "Bir şirketin hukuki ihtiyaçlarını işin günlük akışından ayrı düşünmüyoruz. Ortakların beklentilerini, mevcut yapıyı ve kararın bağlamını birlikte ele alırız.",
    topics: [
      "Ortaklık ilişkileri",
      "Kurumsal danışmanlık",
      "Ticari sözleşmeler",
    ],
  },
  {
    title: "Sözleşmeler",
    line: "İşin dilini anlayarak.",
    text: "Bir sözleşmeyi okumadan önce, düzenlediği ilişkiyi anlamak isteriz. Kapsamı, karşılıklı beklentileri ve üzerinde durmak istediğiniz noktaları konuşuruz.",
    topics: [
      "Sözleşme incelemesi",
      "Müzakere hazırlığı",
      "İş ilişkilerinin değerlendirilmesi",
    ],
  },
  {
    title: "Gayrimenkul",
    line: "Her işlemin kendi bağlamı var.",
    text: "Taşınmaza ilişkin kararlarınızda belgeleri, sözleşmeleri ve mevcut ilişkileri birlikte değerlendiririz. İlk görüşmede konunun kapsamını ve gerekli bilgileri netleştiririz.",
    topics: [
      "Taşınmaz işlemleri",
      "Kira ilişkileri",
      "Mülkiyet uyuşmazlıkları",
    ],
  },
  {
    title: "Uyuşmazlıklar",
    line: "Önce bütün resmi görmek.",
    text: "Bir uyuşmazlığa yalnızca tek bir aşamadan bakmayız. Mevcut durumu, önceliklerinizi ve değerlendirilebilecek yolları dosyanın koşulları içinde ele alırız.",
    topics: ["Uyuşmazlık değerlendirmesi", "Müzakere süreçleri", "Dava takibi"],
  },
];
export function Monogram() {
  const [selected, setSelected] = useState(0);
  const [booking, setBooking] = useState(false);
  const tabs = useRef([]);
  const area = monogramAreas[selected];
  function keyTab(e, index) {
    let next;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (index + 1) % 4;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      next = (index + 3) % 4;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 3;
    else return;
    e.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }
  return (
    <div className="signature monogram">
      <a className="skip-link" href="#monogram-main">
        İçeriğe geç
      </a>
      <header className="monogram-header">
        <Link to="/demo/lawyer-signature" className="monogram-brand">
          MONOGRAM<small>LEGAL</small>
        </Link>
        <nav aria-label="Ana menü">
          <a href="#monogram-alanlar">Uzmanlık alanları</a>
          <button onClick={() => setBooking(true)}>
            İletişim <Arrow diagonal />
          </button>
        </nav>
      </header>
      <main id="monogram-main">
        <section className="monogram-opening">
          <span className="signature-label">
            HUKUKİ DANIŞMANLIK / ATAKUM, SAMSUN
          </span>
          <h1>
            Bazı kararlar,
            <br />
            <em>daha yakından</em>
            <br />
            bakmayı gerektirir.
          </h1>
          <div className="monogram-opening-bottom">
            <span className="monogram-seal" aria-hidden="true">
              M
            </span>
            <p>
              İşinizi, önceliklerinizi ve konunun bütününü anlayarak.
              <br />
              Dikkatle hazırlanmış bir hukuki değerlendirme için.
            </p>
            <a
              href="#monogram-alanlar"
              aria-label="Çalışma alanlarını keşfedin"
            >
              ↓
            </a>
          </div>
        </section>
        <section className="monogram-image">
          <Photo
            src="monogram-room"
            alt="Koyu ahşap, bakır masa lambası ve deri koltuklarla temsili özel görüşme odası"
            eager
          />
          <div>
            <span>MONOGRAM’DA ÇALIŞMA KÜLTÜRÜ</span>
            <p>
              Az söz.
              <br />
              <em>Tam dikkat.</em>
            </p>
          </div>
        </section>
        <section className="monogram-practice" id="monogram-alanlar">
          <div className="monogram-section-head">
            <span className="signature-label">ÇALIŞMA ALANLARI</span>
            <h2>
              Konu değişir.
              <br />
              <em>Özen değişmez.</em>
            </h2>
          </div>
          <div className="monogram-area-layout">
            <div
              role="tablist"
              aria-label="Çalışma alanını seçin"
              aria-orientation="vertical"
              className="monogram-tabs"
            >
              {monogramAreas.map((item, i) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected === i}
                  aria-controls="monogram-panel"
                  id={`monogram-tab-${i}`}
                  tabIndex={selected === i ? 0 : -1}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  key={item.title}
                  onClick={() => setSelected(i)}
                  onKeyDown={(e) => keyTab(e, i)}
                >
                  {item.title}
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <div
              className="monogram-panel"
              id="monogram-panel"
              role="tabpanel"
              aria-labelledby={`monogram-tab-${selected}`}
              tabIndex={0}
            >
              <span className="signature-label">{area.title}</span>
              <h3>{area.line}</h3>
              <p>{area.text}</p>
              <ul>
                {area.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              <button onClick={() => setBooking(true)}>
                Bu konuda görüşelim <Arrow diagonal />
              </button>
            </div>
          </div>
        </section>
        <section className="monogram-method">
          <span className="signature-label">BİRLİKTE ÇALIŞMAK</span>
          <h2>
            Güven, çalışma biçiminde
            <br />
            <em>kendini gösterir.</em>
          </h2>
          <div>
            {[
              [
                "Doğrudan bir konuşma",
                "Görüşmeye sizin önceliklerinizle başlarız. Hangi soruya yanıt aradığınızı ve neyi netleştirmek istediğinizi dinleriz.",
              ],
              [
                "Kapsamı belli bir çalışma",
                "Değerlendirmenin sınırlarını, ihtiyaç duyulan bilgileri ve birlikte çalışma koşullarını başlangıçta konuşuruz.",
              ],
              [
                "Takip edilebilir bir süreç",
                "İletişim biçimini birlikte belirleriz. Gelişmeleri ve bir sonraki adımı anlaşılır biçimde paylaşmaya önem veririz.",
              ],
            ].map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <MeetingPreparation />
        <section className="monogram-contact">
          <span className="signature-label">İLK GÖRÜŞME</span>
          <h2>
            Bir masa.
            <br />
            Açık bir konuşma.
          </h2>
          <div>
            <p>
              Değerlendirmek istediğiniz bir karar veya yanıt bekleyen bir soru.
              Konuyu birlikte netleştirelim.
            </p>
            <button onClick={() => setBooking(true)}>
              Görüşme planlayın <Arrow diagonal />
            </button>
          </div>
        </section>
      </main>
      <SignatureFooter name="MONOGRAM LEGAL" />
      <DemoDock />
      {booking && <Appointment legal onClose={() => setBooking(false)} />}
    </div>
  );
}
