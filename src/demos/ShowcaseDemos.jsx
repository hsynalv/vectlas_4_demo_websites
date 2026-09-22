import {
  TreatmentExplorer,
  ClinicGallery,
  ConsultationGuide,
  FieldNotes,
  ContactAssurance,
} from "../components/showcase/Experiences.jsx";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import {
  Arrow,
  DemoDock,
  Faq,
  Footer,
  Header,
  MissingPage,
  Photo,
  RequestForm,
} from "../components/showcase/Shared.jsx";

const LIVA = "/demo/dental-light";
const NOVA = "/demo/dental-dark";
const ARVEN = "/demo/lawyer-classic";
const ATLAS = "/demo/lawyer-modern";

const dentalFaqs = [
  [
    "İlk randevuda neler konuşacağız?",
    "Önce sizi buraya getiren ihtiyacı ve beklentilerinizi dinleriz. Muayene sonrasında değerlendirmeyi, varsa tedavi seçeneklerini ve bir sonraki adımı birlikte konuşuruz.",
  ],
  [
    "Tedaviye hemen karar vermem gerekir mi?",
    "Sorularınızı sormanız ve seçenekleri değerlendirmeniz için zaman ayırırız. Tedavi planı ve ücret bilgisi size açıklandıktan sonra kararınızı verebilirsiniz.",
  ],
  [
    "Diş hekimi kaygımı paylaşabilir miyim?",
    "Elbette. Daha önce yaşadığınız bir deneyimi veya sizi endişelendiren konuyu randevu öncesinde paylaşabilirsiniz. Görüşmenin temposunu birlikte belirleriz.",
  ],
  [
    "Tedavi ücretini nasıl öğrenebilirim?",
    "İhtiyaçlar kişiden kişiye değişir. Muayenenin ardından önerilen işlemler, alternatifler ve ücretler tedaviye başlamadan önce açıklanır.",
  ],
];

const treatments = [
  [
    "Koruyucu diş hekimliği",
    "Günlük bakımın devamı.",
    "Kontrol randevuları, ağız bakımı değerlendirmesi ve kişiye uygun bakım alışkanlıkları üzerine birlikte çalışırız.",
  ],
  [
    "Gülüş estetiği",
    "Size ait olanı koruyarak.",
    "Renk, form ve gülüş hattını beklentilerinizle birlikte değerlendirir; seçenekleri dişlerinizin mevcut durumuna göre konuşuruz.",
  ],
  [
    "İmplant değerlendirmesi",
    "Her ayrıntısıyla bir plan.",
    "Eksik dişler için seçenekleri, gerekli incelemeleri ve tedavi aşamalarını ilk değerlendirmede ele alırız.",
  ],
  [
    "Şeffaf plak",
    "Günlük hayatınızın içinde.",
    "Diş dizilimiyle ilgili beklentinizi dinler, uygunluğunuzun değerlendirilmesi ve süreç hakkında bilgi veririz.",
  ],
];

function ContactSection({
  legal = false,
  title,
  intro,
  id = "randevu",
  page = false,
}) {
  const Heading = page ? "h1" : "h2";
  return (
    <section className="section contact-section" id={id}>
      <div className="contact-copy">
        <p className="eyebrow">
          {legal ? "İLK GÖRÜŞME" : "SİZE ZAMAN AYIRALIM"}
        </p>
        <Heading>{title}</Heading>
        <p>{intro}</p>
        <div className="contact-detail">
          <span>Konum</span>
          <strong>Atakum, Samsun</strong>
        </div>
        <div className="contact-detail">
          <span>Görüşme biçimi</span>
          <strong>Randevu ile, yüz yüze</strong>
        </div>
        <ContactAssurance legal={legal} />
      </div>
      <div className="form-panel">
        <h3>{legal ? "Görüşme planlayın" : "İlk adımı birlikte atalım"}</h3>
        <RequestForm legal={legal} />
      </div>
    </section>
  );
}

export function Liva() {
  return (
    <div className="site liva">
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>
      <div className="liva-topline">
        Atakum’da, hayatın içinde bir diş kliniği.<span>Önce tanışalım.</span>
      </div>
      <Header
        kind="liva"
        base={LIVA}
        links={[
          ["Yaklaşımımız", "#yaklasim"],
          ["Tedaviler", "#tedaviler"],
          ["Merak ettikleriniz", "#sorular"],
        ]}
        contact="#randevu"
      />
      <main id="main">
        <section className="liva-hero">
          <div className="liva-hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> ATAKUM · AĞIZ VE DİŞ SAĞLIĞI
            </p>
            <h1>
              Kendiniz gibi
              <br />
              <em>gülümseyin.</em>
            </h1>
            <p>
              Rahatça soru sorabildiğiniz, seçeneklerinizi anladığınız ve
              kendinizi iyi hissettiğiniz bir diş hekimliği deneyimi.
            </p>
            <a className="button" href="#randevu">
              Tanışma randevusu <Arrow />
            </a>
            <div className="liva-hero-foot">
              <span className="line-flower" aria-hidden="true">
                ✳
              </span>
              <span>
                İyi bir başlangıç,
                <br />
                <strong>sizi dinlemekle olur.</strong>
              </span>
            </div>
          </div>
          <div className="liva-hero-photo">
            <Photo
              src="portrait"
              alt="Gün ışığında doğal bir gülümseme"
              eager
            />
            <span className="photo-caption">
              Gülüşünüzün en güzel hali: size ait olan.
            </span>
            <div className="liva-photo-tag">
              Biraz güven.
              <br />
              Biraz özen.
              <br />
              <em>Kocaman bir gülümseme.</em>
            </div>
          </div>
        </section>
        <div className="liva-service-strip">
          <span>Koruyucu bakım</span>
          <i>✳</i>
          <span>Gülüş estetiği</span>
          <i>✳</i>
          <span>İmplant değerlendirmesi</span>
          <i>✳</i>
          <span>Şeffaf plak</span>
        </div>
        <section className="section liva-intro" id="yaklasim">
          <p className="eyebrow">LİVA’DA DİŞ HEKİMLİĞİ</p>
          <div>
            <h2>
              Diş hekiminizde
              <br />
              <em>kendinizi rahat hissedin.</em>
            </h2>
            <p>
              Bir süredir ertelediğiniz kontrol, aklınıza takılan bir soru ya da
              gülüşünüzde küçük bir değişiklik. Sizi buraya getiren ne olursa
              olsun, ilk işimiz sizi dinlemek.
            </p>
            <p>
              İhtiyacınızı birlikte anlamak, seçenekleri açıkça anlatmak ve her
              aşamada ne olacağını bilmenizi sağlamak istiyoruz.
            </p>
          </div>
        </section>
        <TreatmentExplorer />
        <section className="liva-clinic">
          <Photo
            src="clinic"
            alt="Doğal ışık alan ferah bir diş muayene odası"
          />
          <div>
            <p className="eyebrow">KLİNİKTE BİR GÜN</p>
            <h2>
              Kapıdan girince
              <br />
              <em>bir nefes alın.</em>
            </h2>
            <p>
              Sakin bir karşılama, açık bir sohbet ve size ayrılan zaman.
              Liva’da klinik deneyimini bu küçük ama önemli ayrıntılarla
              düşünüyoruz.
            </p>
            <a className="text-link" href="#randevu">
              Sizi tanımak isteriz <Arrow />
            </a>
          </div>
        </section>
        <section className="section faq-section" id="sorular">
          <div>
            <p className="eyebrow">AKLINIZDA KALMASIN</p>
            <h2>Gelmeden önce.</h2>
            <p>İlk ziyaretinizi biraz daha tanıdık hale getirelim.</p>
          </div>
          <Faq items={dentalFaqs} />
        </section>
        <ContactSection
          title={
            <>
              Gülümsemek için
              <br />
              <em>bir başlangıç.</em>
            </>
          }
          intro="Size uygun bir zamanda tanışalım. Konuşmak istediğiniz konuyu ve tercih ettiğiniz zamanı seçmeniz yeterli."
        />
      </main>
      <Footer kind="liva" base={LIVA} />
      <DemoDock />
    </div>
  );
}

function NovaHome() {
  return (
    <>
      <section
        className="premium-cover nova-cover"
        aria-labelledby="nova-cover-title"
      >
        <Photo
          src="nova-premium-hero"
          alt="Traverten resepsiyon, doğal ışık ve sıcak ahşap detaylarla tasarlanmış temsili diş kliniği"
          eager
        />
        <div className="cover-shade" aria-hidden="true" />
        <div className="nova-cover-content">
          <p className="eyebrow">ATAKUM · KİŞİYE ÖZEL DİŞ HEKİMLİĞİ</p>
          <h1 id="nova-cover-title">
            Gülüşünüz,
            <br />
            <em>kendi imzanız.</em>
          </h1>
          <p className="cover-description">
            Sizi dinleyen bir yaklaşım.
            <br />
            Kendinizi iyi hissedeceğiniz bir yer.
          </p>
          <Link className="button cover-button" to={NOVA + "/randevu"}>
            İlk görüşmeyi planlayın <Arrow />
          </Link>
        </div>
        <div className="cover-baseline">
          <span>DOĞAL İFADE. ÖZENLİ PLANLAMA.</span>
          <Link to={NOVA + "/klinik"}>
            Kliniği keşfedin <Arrow diagonal />
          </Link>
        </div>
      </section>
      <section className="section nova-philosophy">
        <p className="eyebrow">YAKLAŞIMIMIZ</p>
        <h2>
          İyi bir sonuç,
          <br />
          <em>iyi bir diyalogla başlar.</em>
        </h2>
        <div>
          <p>
            Nasıl bir değişiklik istediğiniz kadar, neleri korumak istediğiniz
            de önemli. Önce beklentinizi anlıyor, ardından ağız sağlığınızı
            bütün olarak değerlendiriyoruz.
          </p>
          <Link className="text-link" to={`${NOVA}/klinik`}>
            NovaDent’i tanıyın <Arrow />
          </Link>
        </div>
      </section>
      <section className="section nova-services" id="tedavi-yaklasimlari">
        <div className="section-heading">
          <p className="eyebrow">TEDAVİ YAKLAŞIMLARI</p>
          <span>Her gülüşün ihtiyacı farklı.</span>
        </div>
        {treatments.slice(1).map(([title, subtitle], index) => (
          <Link
            className="nova-service-row"
            key={title}
            to={`${NOVA}/tedaviler`}
          >
            <Photo
              src={["portrait", "nova-treatment-room", "dental"][index]}
              alt=""
            />
            <span className="premium-service-index">0{index + 1}</span>
            <h2>{title}</h2>
            <span>{subtitle}</span>
            <Arrow diagonal />
          </Link>
        ))}
      </section>
      <ClinicGallery />
      <section className="nova-editorial">
        <Photo
          src="nova-treatment-room"
          alt="Doğal malzemelerle tasarlanmış temsili muayene odası"
        />
        <div>
          <p className="eyebrow">KENDİNİZE ZAMAN AYIRIN</p>
          <h2>
            Acele etmeden.
            <br />
            Birlikte karar vererek.
          </h2>
          <p>
            İlk görüşme; sorularınıza, beklentilerinize ve size uygun
            seçeneklere ayrılmış bir zaman. Nereden başlayacağınızı birlikte
            bulabiliriz.
          </p>
          <Link className="button" to={`${NOVA}/randevu`}>
            İlk görüşmeyi planlayın <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}

function NovaTreatments() {
  return (
    <>
      <section className="section page-intro">
        <p className="eyebrow">NOVADENT / TEDAVİLER</p>
        <h1>
          Size uygun olanı
          <br />
          <em>birlikte bulalım.</em>
        </h1>
        <p>
          Tek bir ideal gülüş yok. Sağlığınızı, beklentinizi ve günlük
          hayatınızı birlikte ele alan bir tedavi planı var.
        </p>
      </section>
      <section className="section treatment-detail-list">
        {treatments.map(([title, subtitle, text], index) => (
          <article key={title}>
            <span className="treatment-type">
              {index === 0
                ? "BAKIM"
                : index === 1
                  ? "ESTETİK"
                  : index === 2
                    ? "FONKSİYON"
                    : "UYUM"}
            </span>
            <div>
              <h2>{title}</h2>
              <p className="large-copy">{subtitle}</p>
            </div>
            <div>
              <p>{text}</p>
              <Link className="text-link" to={`${NOVA}/randevu`}>
                Değerlendirme randevusu <Arrow />
              </Link>
            </div>
          </article>
        ))}
      </section>
      <section className="section faq-section">
        <div>
          <p className="eyebrow">TEDAVİ ÖNCESİNDE</p>
          <h2>
            Sorularınıza
            <br />
            yer var.
          </h2>
        </div>
        <Faq items={dentalFaqs} />
      </section>
    </>
  );
}

function NovaClinic() {
  return (
    <>
      <section className="section page-intro">
        <p className="eyebrow">NOVADENT / KLİNİK</p>
        <h1>
          İyi hissetmek,
          <br />
          <em>burada başlar.</em>
        </h1>
        <p>
          Kliniği yalnızca tedavinin yapıldığı bir yer olarak düşünmüyoruz.
          Karşılandığınız, dinlendiğiniz ve kararlarınızı rahatça verebildiğiniz
          bir alan.
        </p>
      </section>
      <ClinicGallery full />
      <section className="section nova-philosophy">
        <p className="eyebrow">İLK ZİYARETİNİZ</p>
        <h2>
          Önce tanışırız.
          <br />
          <em>Sonra planlarız.</em>
        </h2>
        <div>
          <p>
            Sağlık geçmişiniz ve beklentilerinizle başlayan görüşme, muayene ve
            seçeneklerin değerlendirilmesiyle devam eder. Tedavi adımlarını,
            zamanlamayı ve ücretlendirmeyi önceden konuşuruz.
          </p>
          <Link className="text-link" to={`${NOVA}/randevu`}>
            Görüşme planlayın <Arrow />
          </Link>
        </div>
      </section>
      <section className="section process-section">
        {[
          [
            "01",
            "Sizi dinliyoruz",
            "Beklentilerinizi ve önceki deneyimlerinizi konuşuyoruz.",
          ],
          [
            "02",
            "Birlikte değerlendiriyoruz",
            "Muayene bulgularını ve olası seçenekleri anlaşılır biçimde ele alıyoruz.",
          ],
          [
            "03",
            "Planı netleştiriyoruz",
            "Aşamaları, ziyaretleri ve bakım sürecini birlikte planlıyoruz.",
          ],
        ].map(([num, title, text]) => (
          <article key={num}>
            <span>{num}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </>
  );
}

export function Nova() {
  const isHome = useLocation().pathname.replace(/\/$/, "") === NOVA;
  const links = [
    ["Tedaviler", `${NOVA}/tedaviler`],
    ["Klinik", `${NOVA}/klinik`],
  ];
  return (
    <div className={isHome ? "site nova cover-home" : "site nova"}>
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>
      <Header
        kind="nova"
        base={NOVA}
        links={links}
        contact={`${NOVA}/randevu`}
      />
      <main id="main">
        <Routes>
          <Route index element={<NovaHome />} />
          <Route path="tedaviler" element={<NovaTreatments />} />
          <Route path="klinik" element={<NovaClinic />} />
          <Route
            path="randevu"
            element={
              <ContactSection
                page
                title={
                  <>
                    Tanışmak için
                    <br />
                    <em>güzel bir gün.</em>
                  </>
                }
                intro="Bir tedaviye karar vermiş olmanız gerekmiyor. Aklınızdaki sorularla gelmeniz yeterli. İlk görüşme için tercihlerinizi seçin."
              />
            }
          />
          <Route path="*" element={<MissingPage base={NOVA} />} />
        </Routes>
      </main>
      <Footer kind="nova" base={NOVA} links={links} />
      <DemoDock />
    </div>
  );
}

const lawAreas = [
  [
    "Aile ve özel yaşam",
    "Aile ilişkilerini ilgilendiren hukuki süreçlerde, konunun kişisel boyutuna ve mahremiyetinize özen gösteren bir yaklaşım.",
    "Boşanma · Velayet · Mal rejimi",
  ],
  [
    "İş hayatı",
    "Çalışan ve işveren arasındaki ilişkilerde hakların, yükümlülüklerin ve olası uyuşmazlıkların birlikte değerlendirilmesi.",
    "İş sözleşmeleri · İşçilik alacakları · Uyuşmazlıklar",
  ],
  [
    "Taşınmaz ve kira",
    "Taşınmazlara ilişkin sözleşmelerin incelenmesi, kira ilişkilerinin değerlendirilmesi ve uyuşmazlık takibi.",
    "Kira ilişkileri · Tapu uyuşmazlıkları · Sözleşmeler",
  ],
  [
    "Alacak ve icra",
    "Alacağın dayanağından takip aşamasına kadar belgelerin, seçeneklerin ve sürecin bütün olarak ele alınması.",
    "Alacak takibi · İtirazlar · İcra süreçleri",
  ],
];

export function Arven() {
  return (
    <div className="site arven">
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>
      <Header
        kind="arven"
        base={ARVEN}
        links={[
          ["Büromuz", "#buromuz"],
          ["Çalışma alanları", "#alanlar"],
          ["Yaklaşımımız", "#surec"],
        ]}
        action="Görüşme talebi"
        contact="#iletisim"
      />
      <main id="main">
        <section className="arven-hero">
          <div className="arven-hero-top">
            <span>AVUKATLIK & HUKUKİ DANIŞMANLIK</span>
            <span>ATAKUM, SAMSUN</span>
          </div>
          <div className="arven-hero-grid">
            <div>
              <h1>
                Her meselenin
                <br />
                <em>insani bir</em>
                <br />
                tarafı vardır.
              </h1>
              <p>
                Hukuki bir süreç, hayatınızın bir parçasıdır.
                <br />
                Biz önce o hayatı, sonra dosyayı anlamaya çalışırız.
              </p>
              <a className="button" href="#iletisim">
                Bir görüşmeyle başlayalım <Arrow />
              </a>
            </div>
            <div className="arven-hero-visual">
              <Photo
                src="columns"
                alt="Sakin, gün ışığı alan bir görüşme alanı"
                eager
              />
              <span className="arven-visual-letter" aria-hidden="true">
                A
              </span>
              <span className="arven-visual-caption">
                DİNLEMEK. ANLAMAK. YOL GÖSTERMEK.
              </span>
            </div>
          </div>
          <div className="arven-hero-bottom">
            <span>Açık iletişim. Dikkatli hazırlık. Düzenli takip.</span>
            <a href="#buromuz">Büromuzu tanıyın ↓</a>
          </div>
        </section>
        <section className="section arven-intro" id="buromuz">
          <p className="eyebrow">ARVEN HUKUK</p>
          <div>
            <h2>
              Belirsizliğin içinde,
              <br />
              <em>açık bir konuşma.</em>
            </h2>
            <div className="two-column-copy">
              <p>
                Hukuki destek ararken çoğu zaman ilk ihtiyaç, nerede durduğunuzu
                anlamaktır. Hangi belgeler önemli, hangi sorular yanıt bekliyor,
                bundan sonra ne olabilir?
              </p>
              <p>
                Arven’de görüşmeye bu sorularla başlarız. Konuyu kendi koşulları
                içinde ele alır; olasılıkları, izlenebilecek yolları ve sürecin
                gerektirdiklerini açıkça konuşuruz.
              </p>
            </div>
          </div>
        </section>
        <section className="section arven-areas" id="alanlar">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ÇALIŞMA ALANLARIMIZ</p>
              <h2>
                Hayatın farklı alanlarında,
                <br />
                aynı dikkat.
              </h2>
            </div>
            <p>
              Her dosyayı kendi koşullarıyla
              <br />
              değerlendiriyoruz.
            </p>
          </div>
          <div className="law-area-list">
            {lawAreas.map(([title, text, tags]) => (
              <details key={title}>
                <summary>
                  <h3>{title}</h3>
                  <span aria-hidden="true">+</span>
                </summary>
                <div>
                  <p>{text}</p>
                  <span>{tags}</span>
                  <a className="text-link" href="#iletisim">
                    Bu konuda görüşelim <Arrow />
                  </a>
                </div>
              </details>
            ))}
          </div>
        </section>
        <section className="arven-statement">
          <span aria-hidden="true">“</span>
          <h2>
            Birlikte çalışmanın temeli,
            <br />
            <em>birbirini doğru anlamaktır.</em>
          </h2>
          <p>ARVEN HUKUK’UN ÇALIŞMA İLKESİ</p>
        </section>
        <section className="section arven-process" id="surec">
          <div>
            <p className="eyebrow">NASIL İLERLİYORUZ?</p>
            <h2>
              İlk konuşmadan
              <br />
              sonraki adıma.
            </h2>
          </div>
          <ol>
            {[
              [
                "Tanışma ve dinleme",
                "Konuyu, beklentinizi ve mevcut belgeleri birlikte ele alırız.",
              ],
              [
                "Değerlendirme ve yol haritası",
                "Kapsamı, olası adımları ve çalışma koşullarını netleştiririz.",
              ],
              [
                "Takip ve bilgilendirme",
                "Birlikte çalışmaya karar verdiğimizde süreçteki gelişmeleri düzenli olarak paylaşırız.",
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
        <ConsultationGuide />
        <ContactSection
          legal
          id="iletisim"
          title={
            <>
              Önce sizi
              <br />
              <em>dinleyelim.</em>
            </>
          }
          intro="Konunuzu kısaca seçin, görüşme için size uygun zaman aralığını belirtin. İlk adım, birbirimizi tanımak."
        />
      </main>
      <Footer kind="arven" base={ARVEN} />
      <DemoDock />
    </div>
  );
}

const atlasAreas = [
  [
    "Şirketler & ticaret",
    "İşinizin hukuki çerçevesi.",
    "Şirketin kuruluşundan günlük kararlarına, ortaklık ilişkilerinden ticari sözleşmelere uzanan konuları işletmenin ihtiyaçlarıyla birlikte ele alırız.",
    ["Ortaklık ilişkileri", "Ticari sözleşmeler", "Kurumsal danışmanlık"],
  ],
  [
    "İş ilişkileri",
    "İnsan ve kurum arasında.",
    "İş ilişkilerinin kurulması, sürdürülmesi ve sona ermesi aşamalarında sözleşmeleri, yükümlülükleri ve uyuşmazlıkları değerlendiririz.",
    ["İş sözleşmeleri", "İşyeri süreçleri", "Uyuşmazlık takibi"],
  ],
  [
    "Gayrimenkul",
    "Her yatırımın bir zemini var.",
    "Taşınmaz işlemlerinde belgelerin ve sözleşmelerin incelenmesi, kira ilişkileri ve mülkiyet uyuşmazlıklarında hukuki destek sunarız.",
    ["Kira sözleşmeleri", "Taşınmaz işlemleri", "Mülkiyet uyuşmazlıkları"],
  ],
  [
    "Uyuşmazlık çözümü",
    "Seçenekleri birlikte görmek.",
    "Bir uyuşmazlığı yalnızca dava aşamasıyla sınırlamadan değerlendirir; görüşme, uzlaşma ve yargılama seçeneklerini dosyanın koşullarına göre ele alırız.",
    ["Dava takibi", "Müzakere süreçleri", "Alacak uyuşmazlıkları"],
  ],
];

function AtlasHome() {
  return (
    <>
      <section
        className="premium-cover atlas-cover"
        aria-labelledby="atlas-cover-title"
      >
        <Photo
          src="atlas-premium-hero"
          alt="Ceviz kitaplık, geniş toplantı masası ve bahçeye açılan pencereleriyle temsili hukuk bürosu"
          eager
        />
        <div className="cover-shade" aria-hidden="true" />
        <div className="atlas-cover-content">
          <p className="eyebrow">ATLAS LEGAL / HUKUK & DANIŞMANLIK</p>
          <h1 id="atlas-cover-title">
            Geniş bir perspektif.
            <br />
            <span>Net bir hukuki bakış.</span>
          </h1>
          <div className="atlas-cover-bottom">
            <p className="cover-description">
              İşinizi ve önceliklerinizi anlayarak.
              <br />
              Her kararı, bütün ayrıntılarıyla değerlendirerek.
            </p>
            <Link className="button cover-button" to={ATLAS + "/iletisim"}>
              Bir görüşmeyle başlayalım <Arrow />
            </Link>
          </div>
        </div>
        <div className="cover-baseline">
          <span>ATAKUM, SAMSUN</span>
          <Link to={ATLAS + "/alanlar"}>
            Çalışma alanlarımız <Arrow diagonal />
          </Link>
        </div>
      </section>
      <div className="atlas-topic-strip">
        <span>ŞİRKETLER & TİCARET</span>
        <span>İŞ İLİŞKİLERİ</span>
        <span>GAYRİMENKUL</span>
        <span>UYUŞMAZLIK ÇÖZÜMÜ</span>
      </div>
      <section className="section atlas-intro">
        <p className="eyebrow">İŞİNİZİ ANLAYARAK BAŞLARIZ.</p>
        <h2>
          Hukuki değerlendirme,
          <br />
          kararın bir parçasıdır.
        </h2>
        <div>
          <p>
            Bir sözleşmenin arkasında bir iş ilişkisi, bir uyuşmazlığın
            arkasında bir öncelik vardır. Konuyu anlamak için önce büyük resme
            bakarız.
          </p>
          <p>
            Ardından ayrıntıları inceler, seçenekleri anlaşılır biçimde ortaya
            koyarız. Amacımız, bir sonraki adımı hangi zeminde attığınızı
            bilmenizdir.
          </p>
          <Link className="text-link" to={`${ATLAS}/ekip`}>
            Çalışma kültürümüz <Arrow />
          </Link>
        </div>
      </section>
      <section className="section atlas-practices" id="calisma-alanlari">
        <div className="atlas-practices-visual">
          <Photo
            src="atlas-premium-hero"
            alt="Atlas’ın çalışma yaklaşımını yansıtan temsili toplantı alanı"
          />
          <span>
            BAĞLAMI ANLAMAK.
            <br />
            AYRINTIYI GÖRMEK.
          </span>
        </div>
        <div className="section-heading">
          <h2>Çalışma alanları</h2>
          <Link className="text-link" to={`${ATLAS}/alanlar`}>
            Tümünü inceleyin <Arrow />
          </Link>
        </div>
        <div className="atlas-practice-grid">
          {atlasAreas.map(([title, subtitle, text, tags], index) => (
            <Link key={title} to={`${ATLAS}/alanlar`}>
              <span className="practice-index">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{subtitle}</p>
              <span>{tags[0]}</span>
              <Arrow diagonal />
            </Link>
          ))}
        </div>
      </section>
      <FieldNotes />
      <section className="atlas-callout">
        <p className="eyebrow">DOĞRU SORULARLA BAŞLAYALIM.</p>
        <h2>
          Bir sonraki kararınızı
          <br />
          birlikte değerlendirelim.
        </h2>
        <Link className="button" to={`${ATLAS}/iletisim`}>
          Görüşme planlayın <Arrow />
        </Link>
      </section>
    </>
  );
}

function AtlasAreas() {
  return (
    <>
      <section className="section page-intro">
        <p className="eyebrow">ATLAS LEGAL / ÇALIŞMA ALANLARI</p>
        <h1>
          İşin bütününü görür.
          <br />
          <span>Ayrıntısına ineriz.</span>
        </h1>
        <p>
          Günlük iş kararlarından uyuşmazlık süreçlerine kadar, hukuki
          ihtiyacınızı kendi bağlamında değerlendiriyoruz.
        </p>
      </section>
      <section className="section atlas-area-details">
        {atlasAreas.map(([title, subtitle, text, tags]) => (
          <article key={title}>
            <div>
              <p className="eyebrow">{subtitle}</p>
              <h2>{title}</h2>
            </div>
            <div>
              <p>{text}</p>
              <ul>
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <Link className="text-link" to={`${ATLAS}/iletisim`}>
                Bu alanda görüşme planlayın <Arrow />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

function AtlasTeam() {
  return (
    <>
      <section className="section page-intro">
        <p className="eyebrow">ATLAS LEGAL / EKİP & YAKLAŞIM</p>
        <h1>
          Aynı masada.
          <br />
          <span>Ortak bir dikkatle.</span>
        </h1>
        <p>
          Dosyaya farklı açılardan bakabilen, iletişimi açık tutan ve hazırlığa
          önem veren bir çalışma kültürü.
        </p>
      </section>
      <div className="wide-photo">
        <Photo
          src="office"
          alt="Birlikte çalışmaya uygun aydınlık toplantı alanı"
          eager
        />
        <span>Birlikte düşünmek için alan · Temsili ofis görseli</span>
      </div>
      <section className="section atlas-team-copy">
        <h2>
          Dosyanızın arkasında
          <br />
          bir çalışma disiplini var.
        </h2>
        <div>
          {[
            [
              "Doğrudan iletişim",
              "Sorularınızı kime yönelteceğinizi bilirsiniz. Dosyanın kapsamı ve iletişim biçimi başlangıçta birlikte belirlenir.",
            ],
            [
              "Birlikte değerlendirme",
              "Birden fazla alanı ilgilendiren konuları bütün olarak ele alır, bağlantılı ihtiyaçları aynı çerçevede değerlendiririz.",
            ],
            [
              "Hazırlık ve takip",
              "Belgelerin düzenlenmesinden görüşme notlarına kadar her adımda sürekliliğe ve dikkatli hazırlığa önem veririz.",
            ],
          ].map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="atlas-callout">
        <p className="eyebrow">TANIŞALIM.</p>
        <h2>
          İyi bir çalışma ilişkisi,
          <br />
          açık bir konuşmayla başlar.
        </h2>
        <Link className="button" to={`${ATLAS}/iletisim`}>
          Görüşme planlayın <Arrow />
        </Link>
      </section>
    </>
  );
}

export function Atlas() {
  const isHome = useLocation().pathname.replace(/\/$/, "") === ATLAS;
  const links = [
    ["Çalışma alanları", `${ATLAS}/alanlar`],
    ["Ekibimiz", `${ATLAS}/ekip`],
  ];
  return (
    <div className={isHome ? "site atlas cover-home" : "site atlas"}>
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>
      <Header
        kind="atlas"
        base={ATLAS}
        links={links}
        action="İletişime geçin"
        contact={`${ATLAS}/iletisim`}
      />
      <main id="main">
        <Routes>
          <Route index element={<AtlasHome />} />
          <Route path="alanlar" element={<AtlasAreas />} />
          <Route path="ekip" element={<AtlasTeam />} />
          <Route
            path="iletisim"
            element={
              <ContactSection
                page
                legal
                title={
                  <>
                    Konuyu birlikte
                    <br />
                    <span>netleştirelim.</span>
                  </>
                }
                intro="Yeni bir iş kararı, değerlendirmek istediğiniz bir sözleşme veya mevcut bir uyuşmazlık. Görüşmeye ihtiyacınızı anlayarak başlayalım."
              />
            }
          />
          <Route path="*" element={<MissingPage base={ATLAS} />} />
        </Routes>
      </main>
      <Footer kind="atlas" base={ATLAS} links={links} />
      <DemoDock />
    </div>
  );
}
