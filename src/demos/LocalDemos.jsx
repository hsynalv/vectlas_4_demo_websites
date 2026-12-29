import { useState } from "react";
import {
  Arrow,
  DemoDock,
  Faq,
  Footer,
  Header,
  Photo,
  RequestForm,
} from "../components/showcase/Shared.jsx";

function Booking({ sector, title, intro, heading }) {
  return (
    <section className="section local-booking" id="randevu">
      <div>
        <p className="eyebrow">ATAKUM, SAMSUN</p>
        <h2>{title}</h2>
        <p>{intro}</p>
      </div>
      <div className="form-panel">
        <h3>{heading}</h3>
        <RequestForm sector={sector} />
      </div>
    </section>
  );
}

function Page({ kind, links, action, children }) {
  return (
    <div className={`site local ${kind}`}>
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>
      <Header
        kind={kind}
        base={BASES[kind]}
        links={links}
        action={action}
        contact="#randevu"
      />
      <main id="main">{children}</main>
      <Footer kind={kind} base={BASES[kind]} />
      <DemoDock />
    </div>
  );
}

const BASES = {
  kadran: "/demo/barber-kadran",
  pati: "/demo/pet-pati",
};

const barberServices = [
  ["Saç kesimi", "Yüz hattınıza ve sabah ayırdığınız zamana göre konuşulan bir kesim.", "Makas · Makine · Yıkama"],
  ["Sakal tasarımı", "Uzatmak, toparlamak ya da temizlemek. Önce nasıl taşımak istediğinizi dinleriz.", "Hat çizimi · Sıcak havlu"],
  ["Saç ve sakal", "İkisini birlikte düşünmek isteyenler için tek oturum.", "Kesim · Sakal · Bakım"],
  ["Çocuk tıraşı", "Acele etmeden, çocuğun temposuna göre.", "Kısa oturum"],
];

export function Kadran() {
  return (
    <Page
      kind="kadran"
      action="Sıra al"
      links={[
        ["Hizmetler", "#hizmetler"],
        ["Koltuk", "#koltuk"],
        ["Sorular", "#sorular"],
      ]}
    >
      <section className="kadran-hero">
        <Photo src="kadran-berber" alt="Makineyle saç kesimi yapan bir berberin temsili görseli" eager />
        <div>
          <p className="eyebrow">MAHALLE BERBERİ · ATAKUM</p>
          <h1>
            Vaktinde koltuk.
            <br />
            <em>Yerinde kesim.</em>
          </h1>
          <p>Kapıda beklemek yerine size uyan zamanı seçin.</p>
          <a className="button" href="#randevu">
            Sıra alın <Arrow />
          </a>
        </div>
      </section>
      <section className="section" id="hizmetler">
        <p className="eyebrow">HİZMETLER</p>
        <h2>Koltukta neler yapıyoruz?</h2>
        <ol className="kadran-list">
          {barberServices.map(([title, text, tags], i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <small>{tags}</small>
            </li>
          ))}
        </ol>
      </section>
      <section className="kadran-split" id="koltuk">
        <Photo src="kadran-makas" alt="Parmak arasında saç tutup makasla kesen ellerin temsili yakın planı" />
        <div>
          <p className="eyebrow">USTANIN NOTU</p>
          <h2>Önce nasıl kullandığınızı sorarız.</h2>
          <p>
            Fotoğraftaki model her saçta aynı durmaz. Saçınızın yönünü,
            yoğunluğunu ve günlük alışkanlığınızı konuşup öyle başlarız.
          </p>
        </div>
      </section>
      <section className="section faq-section" id="sorular">
        <div>
          <p className="eyebrow">GELMEDEN ÖNCE</p>
          <h2>Kısa kısa.</h2>
        </div>
        <Faq
          items={[
            ["Randevusuz gelebilir miyim?", "Koltuk uygunsa elbette. Beklememek için önceden sıra almanız iyi olur."],
            ["Fotoğraf getirebilir miyim?", "Getirin. İstediğiniz görünümü anlatmanın en kolay yolu; saçınıza nasıl uyarlanacağını birlikte konuşuruz."],
            ["Ücreti nasıl öğrenirim?", "Yapılacak işlemi konuştuktan sonra, başlamadan önce söylenir."],
          ]}
        />
      </section>
      <Booking
        sector="berber"
        title="Koltuğunuz hazır olsun."
        intro="Hizmeti ve size uyan zaman aralığını seçin."
        heading="Sıra talebi"
      />
    </Page>
  );
}

const pets = [
  ["Kedi", "Mama, kum ve oyun.", "Yaşına ve alışkanlığına göre mama seçenekleri, kum türleri, tırmalama tahtası ve oyuncaklar."],
  ["Köpek", "Yürüyüşten uykuya.", "Boyuna uygun mama, tasma ve göğüs tasması, yatak, ödül ve bakım ürünleri."],
  ["Kuş", "Kafes düzeni ve yem.", "Yem karışımları, tünek, suluk ve kafes içi oyuncaklar."],
  ["Balık", "Akvaryumu kurmak.", "Akvaryum boyutu, filtre, ısıtıcı ve yem seçimi için birlikte plan."],
];

export function Pati() {
  const [selected, setSelected] = useState(0);
  const [name, subtitle, text] = pets[selected];
  return (
    <Page
      kind="pati"
      action="Bize sorun"
      links={[
        ["Dostunuz", "#dostunuz"],
        ["Sorular", "#sorular"],
      ]}
    >
      <section className="pati-hero">
        <div>
          <p className="eyebrow">PETSHOP · ATAKUM</p>
          <h1>
            Evdeki dost için
            <br />
            <em>doğru olanı bulalım.</em>
          </h1>
          <p>Mama, kum, aksesuar. Raflarda kaybolmadan, sorarak seçin.</p>
          <a className="button" href="#randevu">
            Ürün sorun <Arrow />
          </a>
        </div>
        <Photo src="pati-kedi" alt="Keyifle uzanan turuncu kedi" eager />
      </section>
      <section className="section pati-finder" id="dostunuz">
        <p className="eyebrow">KİMİN İÇİN BAKIYORSUNUZ?</p>
        <h2>Dostunuzu seçin.</h2>
        <div className="pati-choices" role="group" aria-label="Evcil hayvan türü">
          {pets.map(([label], i) => (
            <button key={label} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>
              {label}
            </button>
          ))}
        </div>
        <div className="pati-answer">
          <div aria-live="polite">
            <span>{name}</span>
            <h3>{subtitle}</h3>
            <p>{text}</p>
          </div>
          <Photo src="pati-kopek" alt="Dilini çıkarmış bakan siyah köpek" />
        </div>
      </section>
      <section className="section faq-section" id="sorular">
        <div>
          <p className="eyebrow">MERAK EDİLENLER</p>
          <h2>Sormadan almayın.</h2>
        </div>
        <Faq
          items={[
            ["Mamayı değiştirirken nelere dikkat etmeliyim?", "Geçişi birkaç güne yaymak genellikle daha rahattır. Sağlıkla ilgili bir durum varsa veteriner hekiminize danışın."],
            ["Aradığım ürün yoksa?", "Ürünün adını iletin; temin edilip edilemeyeceğini size bildirelim."],
            ["Atakum içine teslimat var mı?", "Teslimat koşulları işletmeye göre belirlenir. Gerçek sitede güncel bilgi burada yer alır."],
          ]}
        />
      </section>
      <Booking
        sector="petshop"
        title="Sorunuzu bırakın."
        intro="Dostunuzu ve aradığınız ürünü seçin."
        heading="Ürün talebi"
      />
    </Page>
  );
}
