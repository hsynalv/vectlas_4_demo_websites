import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow, Photo, RequestForm } from "./Shared.jsx";

function DetailDialog({ title, onClose, children }) {
  const ref = useRef(null);
  const id = useId();
  useEffect(() => {
    const previous = document.body.style.overflow;
    ref.current.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="trust-dialog"
      aria-labelledby={id}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current.close();
      }}
    >
      <div className="trust-dialog-body">
        <div className="trust-dialog-head">
          <span>ÖRNEK WEB DENEYİMİ</span>
          <button
            type="button"
            autoFocus
            aria-label="Pencereyi kapat"
            onClick={() => ref.current.close()}
          >
            Kapat ×
          </button>
        </div>
        <h2 id={id}>{title}</h2>
        {children}
      </div>
    </dialog>
  );
}

export function MobileContact({ templateId }) {
  const [action, setAction] = useState(null);
  const legal = templateId.startsWith("lawyer");
  const sector = {
    "barber-kadran": "berber",
    "pet-pati": "petshop",
  }[templateId];
  const formName = legal
    ? "Görüşme"
    : sector === "petshop"
      ? "Ürün sor"
      : "Randevu";
  return (
    <>
      <div
        className={`mobile-contact-bar mobile-${templateId}`}
        role="group"
        aria-label="Hızlı iletişim"
      >
        <button type="button" onClick={() => setAction("Ara")}>
          <span aria-hidden="true">↗</span>Ara
        </button>
        <button type="button" onClick={() => setAction("WhatsApp")}>
          WhatsApp
        </button>
        <button
          type="button"
          className="mobile-contact-primary"
          onClick={() => setAction("form")}
        >
          {formName} <Arrow />
        </button>
      </div>
      {action && (
        <DetailDialog
          title={
            action === "form"
              ? legal
                ? "İlk görüşmeyi planlayın."
                : "Size zaman ayıralım."
              : action === "Ara"
                ? "Bir telefon kadar yakın."
                : "Konuşmaya buradan başlayın."
          }
          onClose={() => setAction(null)}
        >
          {action === "form" ? (
            <>
              <p>
                Atakum, Samsun
                {!sector && " · Randevu ile yüz yüze görüşme"}
              </p>
              <RequestForm legal={legal} sector={sector} />
            </>
          ) : (
            <>
              <p>
                Bu bir örnek sitedir. Gerçek projede bu düğme{" "}
                {action === "Ara"
                  ? "işletmenin telefon numarasını aramak"
                  : "işletmenin WhatsApp hesabında sohbet başlatmak"}{" "}
                için kullanılır.
              </p>
              <p className="trust-note">
                Şu anda arama başlatılmaz veya mesaj gönderilmez.
              </p>
              <button
                className="trust-action"
                onClick={() => setAction("form")}
              >
                {legal
                  ? "Görüşme formunu deneyin"
                  : sector === "petshop"
                    ? "Talep formunu deneyin"
                    : "Randevu formunu deneyin"}{" "}
                <Arrow />
              </button>
            </>
          )}
        </DetailDialog>
      )}
    </>
  );
}

export function LivaDoctor() {
  const [open, setOpen] = useState(false);
  return (
    <section className="section liva-doctor" id="hekiminiz">
      <div className="doctor-photo">
        <Photo
          src="liva-doctor"
          alt="Hekim tanıtımı için hazırlanmış temsili portre"
        />
        <span>ÖRNEK HEKİM PROFİLİ · TEMSİLİ PORTRE</span>
      </div>
      <div className="doctor-copy">
        <p className="eyebrow">HEKİMİNİZLE TANIŞIN</p>
        <h2>
          Önce sizi
          <br />
          <em>dinleyerek başlıyorum.</em>
        </h2>
        <h3>Dt. Elif Yılmaz</h3>
        <p>
          İlk görüşmede sizi buraya getiren ihtiyacı, beklentilerinizi ve
          aklınıza takılanları konuşuruz. Seçenekleri birlikte anlamak, iyi bir
          başlangıcın parçasıdır.
        </p>
        <div className="doctor-topics">
          Koruyucu bakım <span>·</span> Gülüş estetiği <span>·</span> Şeffaf
          plak
        </div>
        <button
          type="button"
          className="text-link"
          onClick={() => setOpen(true)}
        >
          Hekiminizi tanıyın <Arrow />
        </button>
        <p className="trust-note">
          İsim ve profil, tasarımı göstermek için oluşturulmuştur.
        </p>
      </div>
      {open && (
        <DetailDialog title="Dt. Elif Yılmaz" onClose={() => setOpen(false)}>
          <span className="trust-profile-label">
            LİVA DENTAL / ÖRNEK HEKİM PROFİLİ
          </span>
          <h3>Her soruya yer ayıran bir yaklaşım.</h3>
          <p>
            İlk görüşmede tedavi beklentiniz kadar, geçmiş deneyimlerinizi ve
            kaygılarınızı da dinlerim. Muayene sonrasında değerlendirmeyi
            anlaşılır biçimde paylaşmak ve karar vermeniz için zaman ayırmak
            isterim.
          </p>
          <h3>Birlikte konuşabileceğimiz konular</h3>
          <ul>
            <li>Günlük bakım ve kontrol ihtiyaçları</li>
            <li>Gülüşünüzle ilgili renk ve form beklentileri</li>
            <li>Şeffaf plak değerlendirmesine ilişkin sorular</li>
          </ul>
          <p className="trust-note">
            Bu kişi kurgusaldır. Gerçek projede hekimin onayladığı özgeçmiş,
            eğitim ve mesleki bilgiler kullanılır.
          </p>
          <a
            className="trust-action"
            href="#randevu"
            onClick={() => setOpen(false)}
          >
            Tanışma randevusu <Arrow />
          </a>
        </DetailDialog>
      )}
    </section>
  );
}

const team = [
  {
    name: "Av. Selin Kaya",
    area: "Şirketler & ticaret",
    text: "İşin günlük akışını, ortakların beklentilerini ve sözleşmelerin kapsamını birlikte ele alan bir çalışma yaklaşımı.",
    topics: [
      "Şirketler ve ortaklık ilişkileri",
      "Ticari sözleşmeler",
      "Kurumsal danışmanlık",
    ],
  },
  {
    name: "Av. Kerem Arslan",
    area: "İş ilişkileri & uyuşmazlıklar",
    text: "İş ilişkilerindeki soruları ve uyuşmazlıkları mevcut belgeler, iletişim ve tarafların öncelikleriyle birlikte değerlendiren bir yaklaşım.",
    topics: [
      "İş sözleşmeleri",
      "İşyeri süreçleri",
      "Uyuşmazlık değerlendirmesi",
    ],
  },
  {
    name: "Av. Derya Demir",
    area: "Gayrimenkul & sözleşmeler",
    text: "Taşınmaz işlemlerini ve sözleşmeleri düzenledikleri ilişkinin bütünü içinde değerlendiren, hazırlığa ve açık iletişime önem veren bir yaklaşım.",
    topics: ["Taşınmaz işlemleri", "Kira ilişkileri", "Sözleşme incelemesi"],
  },
];
export function AtlasPeople({ compact = false }) {
  const [selected, setSelected] = useState(null);
  return (
    <section
      className={`section atlas-people ${compact ? "people-compact" : ""}`}
      id="atlas-ekip"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">AYNI MASADA, FARKLI BAKIŞ AÇILARI</p>
          <h2>
            Birlikte düşünen
            <br />
            bir ekip.
          </h2>
        </div>
        {compact && (
          <Link className="text-link" to="/demo/lawyer-modern/ekip">
            Ekibi tanıyın <Arrow />
          </Link>
        )}
      </div>
      <div className="atlas-team-photo">
        <Photo
          src="atlas-team"
          alt="Atlas Legal ekip konsepti için hazırlanmış üç kişilik temsili ekip fotoğrafı"
        />
        <span>ÖRNEK EKİP KİMLİKLERİ · TEMSİLİ GÖRSEL</span>
      </div>
      <div className="atlas-people-grid">
        {team.map((person, i) => (
          <button
            type="button"
            aria-haspopup="dialog"
            key={person.name}
            onClick={() => setSelected(i)}
          >
            <span>{person.area}</span>
            <h3>{person.name}</h3>
            <span className="people-profile-link">
              Profili inceleyin <Arrow diagonal />
            </span>
          </button>
        ))}
      </div>
      {selected !== null && (
        <DetailDialog
          title={team[selected].name}
          onClose={() => setSelected(null)}
        >
          <span className="trust-profile-label">
            ATLAS LEGAL / ÖRNEK EKİP PROFİLİ
          </span>
          <h3>{team[selected].area}</h3>
          <p>{team[selected].text}</p>
          <ul>
            {team[selected].topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <h3>İlk görüşmede</h3>
          <p>
            Konuyu, mevcut belgeleri ve netleştirmek istediğiniz soruları
            birlikte ele alır; değerlendirmenin kapsamını ve bir sonraki adımı
            konuşuruz.
          </p>
          <p className="trust-note">
            İsim ve mesleki profil tasarım örneğidir. Gerçek kişiye ait eğitim,
            baro kaydı veya mesleki geçmiş iddiası içermez.
          </p>
          <Link
            className="trust-action"
            to="/demo/lawyer-modern/iletisim"
            onClick={() => setSelected(null)}
          >
            Görüşme planlayın <Arrow />
          </Link>
        </DetailDialog>
      )}
    </section>
  );
}

export function MeetingPreparation() {
  return (
    <section className="monogram-preparation">
      <span className="signature-label">GÖRÜŞMEDEN ÖNCE</span>
      <h2>
        Biraz hazırlık.
        <br />
        <em>Daha açık bir konuşma.</em>
      </h2>
      <p>
        Her şeyi hazır etmeniz gerekmiyor. Elinizde varsa bu bilgiler, konuyu
        birlikte anlamamıza yardımcı olabilir.
      </p>
      <div>
        {[
          [
            "Konunun kısa özeti",
            "Neler yaşandığını ve önemli tarihleri birkaç cümleyle not edebilirsiniz.",
          ],
          [
            "İlgili belgeler",
            "Konuyla bağlantılı sözleşme, yazışma ve bildirimleri bir araya getirebilirsiniz.",
          ],
          [
            "Sorularınız",
            "Görüşmeden hangi konuları netleştirerek ayrılmak istediğinizi düşünün.",
          ],
        ].map(([title, text]) => (
          <details key={title}>
            <summary>
              {title}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{text}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
