import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow, Photo } from "./Shared.jsx";

const treatmentStories = [
  {
    label: "Kontrol & bakım",
    title: "Küçük bir kontrol.\nİyi bir alışkanlık.",
    text: "Bir şikâyetiniz olmasa da ağız sağlığınız hakkında konuşmak için zaman ayırabilirsiniz. Günlük bakımınızı ve kontrol ihtiyaçlarınızı birlikte değerlendirelim.",
    image: "clinic",
    alt: "Gün ışığı alan bir diş muayene odası",
    question: "Son kontrolünüzde aklınıza takılan bir şey kaldı mı?",
    subject: "Rutin kontrol",
  },
  {
    label: "Gülüş estetiği",
    title: "İfadeniz değişmeden,\ngülüşünüze özen.",
    text: "Gülüşünüzde neyi sevdiğinizi ve neyin değişmesini istediğinizi dinleyerek başlarız. Renk ve form beklentinizi mevcut diş yapınızla birlikte ele alırız.",
    image: "portrait",
    alt: "Doğal ışıkta gülümseyen bir kişi",
    question: "Gülüşünüzde korumak istediğiniz ayrıntı ne?",
    subject: "Gülüş estetiği",
  },
  {
    label: "İmplant",
    title: "Önce sorularınız.\nSonra bir yol haritası.",
    text: "Eksik dişlerle ilgili seçenekleri konuşurken yalnızca işlem hakkında değil; aşamalar, zamanlama ve sonraki bakım hakkında da sorularınıza yer ayırırız.",
    image: "clinic",
    alt: "İlk değerlendirme için hazırlanmış muayene alanı",
    question: "Süreç hakkında en çok neyi merak ediyorsunuz?",
    subject: "İmplant değerlendirmesi",
  },
  {
    label: "Şeffaf plak",
    title: "Günlük hayatınızı\nbirlikte düşünelim.",
    text: "Diş dizilimiyle ilgili beklentinizi, günlük rutininizi ve aklınızdaki soruları dinleriz. Uygunluğun değerlendirilmesi, planın ilk adımıdır.",
    image: "dental",
    alt: "Şeffaf diş plağı kullanımı",
    question: "Tedavinin günlük rutininize nasıl uyacağını konuşalım mı?",
    subject: "Şeffaf plak",
  },
];

export function TreatmentExplorer() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef([]);
  const story = treatmentStories[selected];
  function moveTab(event, index) {
    let next;
    if (event.key === "ArrowRight")
      next = (index + 1) % treatmentStories.length;
    else if (event.key === "ArrowLeft")
      next = (index + treatmentStories.length - 1) % treatmentStories.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = treatmentStories.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }
  return (
    <section className="section treatment-explorer" id="tedaviler">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SİZİ BURAYA GETİREN NE?</p>
          <h2>
            Gülüşünüzün ihtiyacına
            <br />
            <em>birlikte bakalım.</em>
          </h2>
        </div>
        <p>
          Bir başlık seçin.
          <br />
          İlk görüşmeye buradan başlayabiliriz.
        </p>
      </div>
      <div
        className="treatment-tabs"
        role="tablist"
        aria-label="Tedavi yaklaşımları"
      >
        {treatmentStories.map((item, index) => (
          <button
            type="button"
            role="tab"
            id={`treatment-tab-${index}`}
            aria-controls="treatment-story"
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            key={item.label}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            onClick={() => setSelected(index)}
            onKeyDown={(e) => moveTab(e, index)}
          >
            {item.label}
            <Arrow diagonal />
          </button>
        ))}
      </div>
      <div
        className="treatment-story"
        id="treatment-story"
        role="tabpanel"
        aria-labelledby={`treatment-tab-${selected}`}
        tabIndex={0}
      >
        <div className="treatment-story-photo">
          <Photo src={story.image} alt={story.alt} />
          <span>LİVA DENTAL · SİZE ZAMAN AYIRIR.</span>
        </div>
        <div className="treatment-story-copy" key={story.label}>
          <p className="eyebrow">{story.label}</p>
          <h3>{story.title}</h3>
          <p>{story.text}</p>
          <div className="treatment-question">
            <span aria-hidden="true">↳</span>
            <p>{story.question}</p>
          </div>
          <Link
            className="text-link"
            to={`/demo/dental-light?konu=${encodeURIComponent(story.subject)}#randevu`}
          >
            Bu konuda görüşelim <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ExperienceDialog({
  title,
  onClose,
  children,
  className = "",
  onKeyDown,
}) {
  const dialog = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    dialog.current.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  return (
    <dialog
      className={`experience-dialog ${className}`}
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current.close();
      }}
    >
      <div className="dialog-content">
        <div className="dialog-header">
          <h2 id={titleId}>{title}</h2>
          <button
            className="dialog-close"
            type="button"
            autoFocus
            onClick={() => dialog.current.close()}
            aria-label="Pencereyi kapat"
          >
            Kapat <span aria-hidden="true">×</span>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

const clinicSpaces = [
  {
    image: "nova-premium-hero",
    label: "Karşılama alanı",
    subtitle: "İlk andan itibaren sakinlik.",
    text: "Doğal malzemeler, gün ışığı ve ferah bir bekleme alanı. Kliniğin temposu, kapıdan girdiğiniz anda değişsin istedik.",
    alt: "Traverten resepsiyon ve rahat oturma alanıyla temsili NovaDent kliniği",
  },
  {
    image: "nova-treatment-room",
    label: "Muayene & görüşme",
    subtitle: "Sorularınıza ayrılmış bir yer.",
    text: "Tedavi koltuğundan önce bir konuşma. Beklentilerinizi paylaşabileceğiniz görüşme alanı ve gün ışığı alan bir muayene odası.",
    alt: "Ceviz dolaplar ve mürdüm diş koltuğuyla temsili muayene ve görüşme odası",
  },
];

export function ClinicGallery({ full = false }) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const space = clinicSpaces[selected];
  function step(direction) {
    setSelected(
      (index) =>
        (index + direction + clinicSpaces.length) % clinicSpaces.length,
    );
  }
  return (
    <section
      className={`section clinic-gallery ${full ? "gallery-full" : ""}`}
      id="klinik-galerisi"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">NOVADENT’TE BİR GÜN</p>
          <h2>
            Gelmeden önce,
            <br />
            <em>biraz tanıdık gelsin.</em>
          </h2>
        </div>
        {!full && (
          <Link className="text-link" to="/demo/dental-dark/klinik">
            Kliniği tanıyın <Arrow />
          </Link>
        )}
      </div>
      <div className="gallery-stage">
        <button
          className="gallery-image"
          type="button"
          onClick={() => setExpanded(true)}
          aria-label={`${space.label} görselini büyüt`}
        >
          <Photo src={space.image} alt={space.alt} />
          <span className="gallery-enlarge">
            Yakından bakın <Arrow diagonal />
          </span>
        </button>
        <div className="gallery-caption">
          <span>{String(selected + 1).padStart(2, "0")} / 02</span>
          <h3>{space.subtitle}</h3>
          <p>{space.text}</p>
        </div>
      </div>
      <div
        className="gallery-controls"
        role="group"
        aria-label="Klinik alanını seçin"
      >
        {clinicSpaces.map((item, index) => (
          <button
            type="button"
            aria-pressed={selected === index}
            key={item.image}
            onClick={() => setSelected(index)}
          >
            <span className="gallery-thumb">
              <Photo src={item.image} alt="" />
            </span>
            <span>{item.label}</span>
            <Arrow />
          </button>
        ))}
      </div>
      <p className="gallery-disclaimer">
        Mekân görselleri örnek klinik kimliği için hazırlanmış temsili
        tasarımlardır.
      </p>
      {expanded && (
        <ExperienceDialog
          title="Kliniğe yakından bakın"
          onClose={() => setExpanded(false)}
          className="gallery-dialog"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              step(e.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          <Photo src={space.image} alt={space.alt} eager />
          <div className="gallery-dialog-controls">
            <button
              type="button"
              aria-label="Önceki klinik görseli"
              onClick={() => step(-1)}
            >
              ←
            </button>
            <p aria-live="polite">
              {space.label} <span>{selected + 1} / 2</span>
            </p>
            <button
              type="button"
              aria-label="Sonraki klinik görseli"
              onClick={() => step(1)}
            >
              →
            </button>
          </div>
        </ExperienceDialog>
      )}
    </section>
  );
}

const prepItems = [
  [
    "Konunun kısa bir özeti",
    "Neler oldu, neyi netleştirmek istiyorsunuz? Birkaç cümle ve önemli tarihler yeterli bir başlangıç.",
  ],
  [
    "Elinizdeki ilgili belgeler",
    "Görüşmek istediğiniz konuyla ilgili yazışma ve belgeleri bir araya getirin. İlk görüşmede hangilerinin gerekli olduğunu konuşabiliriz.",
  ],
  [
    "Aklınızdaki sorular",
    "Görüşme sırasında unutmak istemediğiniz soruları not alın. Önceliğinizi bilmek, size ayrılan zamanı daha iyi kullanmamızı sağlar.",
  ],
];

export function ConsultationGuide() {
  const [checked, setChecked] = useState([]);
  return (
    <section className="consultation-guide" id="gorusmeye-hazirlik">
      <div className="consultation-photo">
        <Photo
          src="arven-consultation"
          alt="Görüşme için hazırlanmış masa, dosya ve kalem; temsili büro görseli"
        />
        <div>
          <p className="eyebrow">İLK GÖRÜŞMEYE DOĞRU</p>
          <h2>
            Konuşmaya
            <br />
            <em>yer açalım.</em>
          </h2>
        </div>
      </div>
      <div className="consultation-checklist">
        <p className="eyebrow">KÜÇÜK BİR HAZIRLIK</p>
        <h3>
          Gelmeden önce
          <br />
          aklınızda bulunsun.
        </h3>
        <p>
          Her şeyi hazır etmeniz gerekmiyor. Bu kısa liste, ilk konuşmayı daha
          kolay hale getirmek için.
        </p>
        <div className="prep-list">
          {prepItems.map(([title, text], index) => (
            <label
              key={title}
              className={checked.includes(index) ? "is-checked" : ""}
            >
              <input
                type="checkbox"
                checked={checked.includes(index)}
                onChange={(e) =>
                  setChecked((values) =>
                    e.target.checked
                      ? [...values, index]
                      : values.filter((value) => value !== index),
                  )
                }
              />
              <span className="prep-check" aria-hidden="true">
                ✓
              </span>
              <span>
                <strong>{title}</strong>
                <span>{text}</span>
              </span>
            </label>
          ))}
        </div>
        <div className="prep-status">
          <span aria-live="polite">
            {checked.length === 3
              ? "Hazırlık listeniz tamam."
              : `${checked.length} / 3 başlığı gözden geçirdiniz.`}
          </span>
          {checked.length > 0 && (
            <button type="button" onClick={() => setChecked([])}>
              Sıfırla
            </button>
          )}
        </div>
        <a className="text-link" href="#iletisim">
          Görüşme planlayın <Arrow />
        </a>
      </div>
    </section>
  );
}

const fieldNotes = [
  {
    type: "İLK GÖRÜŞME",
    title: "İyi bir görüşme, doğru sorularla başlar.",
    excerpt:
      "İlk konuşmadan önce önceliklerinizi netleştirmek için kısa bir hazırlık.",
    image: "atlas-premium-hero",
    paragraphs: [
      "Bir görüşmenin ilk amacı, konunun tamamını aynı anda çözmek değil; neyi konuştuğumuzu ve sizin için neyin önemli olduğunu doğru anlamaktır.",
      "İlk konuşmaya gelirken üç noktayı düşünmeniz yardımcı olabilir: bugün bulunduğunuz durum, ulaşmak istediğiniz sonuç ve aklınızdaki sorular. Kısa bir olay özeti ve mevcut belgeler, konuyu birlikte anlamak için bir başlangıçtır.",
      "Görüşmenin sonunda bir sonraki adımın ne olduğunu, ek belge gerekip gerekmediğini ve çalışma kapsamının nasıl belirleneceğini konuşabiliriz.",
    ],
    questions: [
      "Önceliğim hangi konuyu netleştirmek?",
      "Mevcut durumu hangi belgeler anlatıyor?",
      "Görüşmeden hangi soruları yanıtlayarak ayrılmak istiyorum?",
    ],
  },
  {
    type: "ÇALIŞMA YÖNTEMİ",
    title: "Bir sözleşmenin arkasındaki işi anlamak.",
    excerpt:
      "Belgeden önce konuştuğumuz şey: iş ilişkisinin nasıl yürümesini istediğiniz.",
    paragraphs: [
      "Bir belgeyi değerlendirmeye başlamadan önce o belgenin hangi ilişkiyi düzenlediğini anlamak isteriz. Tarafların beklentileri, işin kapsamı ve günlük işleyiş; görüşmenin doğal bir parçasıdır.",
      "Bu nedenle ilk konuşma yalnızca belge üzerinde ilerlemez. İşin nasıl yürüdüğünü, kimin hangi aşamada rol aldığını ve sizin için hangi konuların önemli olduğunu da dinleriz.",
      "İncelemenin kapsamı, paylaşılacak belgeler ve sonraki adımlar birlikte netleştirilir. Böylece değerlendirme, işin gerçek koşulları içinde yapılabilir.",
    ],
    questions: [
      "Bu iş ilişkisi pratikte nasıl yürüyor?",
      "Tarafların üzerinde uzlaştığı beklentiler neler?",
      "Hangi noktalar henüz açık değil?",
    ],
  },
  {
    type: "İLETİŞİM",
    title: "Bir sonraki adımı bilmenin değeri.",
    excerpt:
      "Dosya takibinde açık iletişim ve birlikte belirlenen bir çalışma düzeni.",
    paragraphs: [
      "Birlikte çalışırken yalnızca yapılan işlemleri değil, bir sonraki adımın ne olduğunu da bilmeniz önemlidir. İletişim biçimini başlangıçta konuşmak, belirsizliği azaltır.",
      "Hangi konularda bilgi paylaşılacağı, soruların kime yöneltileceği ve ek belgelere nasıl ulaşılacağı üzerinde anlaşırız. Konunun niteliğine göre bu düzeni birlikte kurarız.",
      "Her dosyanın koşulları farklıdır. Süreçte yeni bilgiler ortaya çıktığında bunları mevcut değerlendirmeyle birlikte ele alır, gerekiyorsa sonraki adımları yeniden konuşuruz.",
    ],
    questions: [
      "Sorularımı kime yöneltebilirim?",
      "Benden hangi bilgiler bekleniyor?",
      "Bir sonraki görüşmede neyi değerlendireceğiz?",
    ],
  },
];

export function FieldNotes() {
  const [active, setActive] = useState(null);
  return (
    <section className="section field-notes" id="calisma-notlari">
      <div className="section-heading">
        <div>
          <p className="eyebrow">ATLAS LEGAL / ÇALIŞMA NOTLARI</p>
          <h2>Birlikte düşünmek için.</h2>
        </div>
        <p>
          Yaklaşımımızı tanıtan
          <br />
          kısa okuma notları.
        </p>
      </div>
      <div className="notes-grid">
        {fieldNotes.map((note, index) => (
          <button
            type="button"
            className={`note-card ${index === 0 ? "note-featured" : ""}`}
            key={note.title}
            onClick={() => setActive(index)}
            aria-haspopup="dialog"
          >
            {note.image && <Photo src={note.image} alt="" />}
            <div className="note-card-content">
              <span className="note-category">
                {note.type} <span>2 DK OKUMA</span>
              </span>
              <h3>{note.title}</h3>
              <p>{note.excerpt}</p>
              <span className="note-read">
                Notu okuyun <Arrow diagonal />
              </span>
            </div>
          </button>
        ))}
      </div>
      {active !== null && (
        <ExperienceDialog
          title="Atlas Legal · Çalışma notu"
          onClose={() => setActive(null)}
          className="article-dialog"
        >
          <article>
            <p className="eyebrow">{fieldNotes[active].type} · 2 DK OKUMA</p>
            <h3>{fieldNotes[active].title}</h3>
            {fieldNotes[active].paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <aside>
              <h4>Görüşmeye taşınabilecek sorular</h4>
              <ul>
                {fieldNotes[active].questions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ul>
            </aside>
            <p className="note-context">
              Bu notlar çalışma yaklaşımını tanıtır; belirli bir dosyaya ilişkin
              hukuki değerlendirme içermez.
            </p>
            <Link
              className="button"
              to="/demo/lawyer-modern/iletisim"
              onClick={() => setActive(null)}
            >
              Konunuzu birlikte konuşalım <Arrow />
            </Link>
          </article>
        </ExperienceDialog>
      )}
    </section>
  );
}

export function ContactAssurance({ legal }) {
  return (
    <div className="contact-assurance">
      <span className="assurance-symbol" aria-hidden="true">
        ↗
      </span>
      <p>
        <strong>
          {legal
            ? "Önce kapsamı netleştiririz."
            : "Karar vermek için zamanınız var."}
        </strong>
        <span>
          {legal
            ? "İlk görüşmede ihtiyacınızı, izlenebilecek adımları ve birlikte çalışma koşullarını konuşuruz."
            : "İlk görüşme, sorularınıza ve seçeneklerinize ayrılmış bir zaman. Bir tedaviye karar vermiş olmanız gerekmiyor."}
        </span>
      </p>
    </div>
  );
}
