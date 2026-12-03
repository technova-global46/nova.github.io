// Prime Nova Spor Kulübü — Merkezi Veri Katmanı (SportsPress, Events Calendar, Kurumsal & Haberler)
window.NOVA_DATA = {
  club: {
    name: "Prime Nova Spor Kulübü",
    shortName: "NOVA SK",
    slogan: "#ZİRVEBİZİM",
    sponsorName: "Final Okulları",
    hallName: "Final Okulları Spor Salonu",
    mapUrl: "https://maps.app.goo.gl/t3p4Ksqc9mzers7J6",
    phoneDisplay: "+90 533 121 66 82",
    phoneRaw: "+905331216682",
    whatsappRaw: "905331216682",
    email: "iletisim@primenovask.org.tr",
    logo: "assets/img/nova-logo.jpg",
    anthemAudio: "assets/audio/nova-mars.mp3",
    colors: {
      navy: "#0D2240",
      orange: "#F26522"
    }
  },

  heroSlides: [
    {
      id: "h1",
      badge: "U18 ERKEK BASKETBOL • LİDER",
      title: "Parkede Zirve Yürüyüşü: Prime Nova 84-69 Galip!",
      summary: "U18 Erkek Basketbol Takımımız Final Okulları Spor Salonu’nda oynanan kritik karşılaşmadan farklı galibiyetle ayrılarak liderliğini sürdürdü.",
      img: "galeri/musabaka-u18-erkek-basketbol.jpg",
      ctaText: "Basketbol Şubesi",
      ctaHref: "basketbol.html",
      secondaryText: "Fikstür & Skorlar",
      secondaryHref: "fikstur.html"
    },
    {
      id: "h2",
      badge: "KADIN VOLEYBOL • NAMAĞLUP SERİ",
      title: "Filede Nova Fırtınası: 8 Maçta 8 Galibiyet!",
      summary: "Kadın Voleybol ve Yıldız Kızlar takımlarımız bölge liginde set vermeden zirve yürüyüşüne devam ediyor.",
      img: "galeri/kadin-voleybol-turnuva.jpg",
      fallbackImg: "galeri/musabaka-kadin-voleybol.jpg",
      ctaText: "Voleybol Şubesi",
      ctaHref: "voleybol.html",
      secondaryText: "Kadroyu İncele",
      secondaryHref: "voleybol.html#kadro"
    },
    {
      id: "h3",
      badge: "2026-2027 SPOR OKULLARI & AKADEMİ",
      title: "Basketbol, Voleybol, GYMball ve Tenis Ön Kayıtları Açık!",
      summary: "Final Okulları Spor Salonu’nda uzman antrenör kadromuzla yaş gruplarına özel deneme antrenmanlarına hemen başvurun.",
      img: "galeri/antrenman-gymball-gelisim.jpg",
      fallbackImg: "galeri/afis-2026-27-forma-destek-paketi.jpg",
      ctaText: "Hemen Ön Kayıt Ol",
      ctaHref: "on-kayit.html",
      secondaryText: "Salon Konumu",
      secondaryHref: "on-kayit.html#harita"
    },
    {
      id: "h4",
      badge: "TENİS PERFORMANS & AKADEMİ",
      title: "Kış Kupası Bölge Turnuvasında Çeyrek Finaldeyiz!",
      summary: "Kırmızı, turuncu, yeşil top akademi gruplarımız ve performans kort oyuncularımızla kortta güçlü adımlar.",
      img: "galeri/tenis-akademi-kort.jpg",
      fallbackImg: "galeri/tenis-akademi-kort.jpg",
      ctaText: "Tenis Şubesi",
      ctaHref: "tenis.html",
      secondaryText: "Antrenman Saatleri",
      secondaryHref: "tenis.html#program"
    }
  ],

  branches: {
    basketbol: {
      key: "basketbol",
      name: "Basketbol",
      pageUrl: "basketbol.html",
      cardTheme: "orange",
      badge: "TBF ALTYAPI & AKADEMİ",
      shortTeams: "U18 Erkek • U16 Gelişim • U14 & U12 Akademi",
      heroImg: "galeri/musabaka-u18-erkek-basketbol.jpg",
      fallbackImg: "galeri/musabaka-u18-erkek-basketbol.jpg",
      tagline: "Hızlı Hücum, Geçilmez Savunma, Karakterli Sporcu Kültürü",
      description: "Prime Nova Basketbol Şubesi; Final Okulları Spor Salonu’nun tam ölçülü parke sahasında U18 Erkek Basketbol A Genç takımından U10-U12 temel basketbol akademisine kadar bilimsel antrenman periyodizasyonu ile çalışmaktadır.",
      headCoach: "Koç Murat Demir (TBF C/B Kademe • Altyapı Koordinatörü)",
      assistantCoach: "Yard. Antrenör Emre Yılmaz (Kondisyon & Şut Mekaniği)",
      subTeams: [
        {
          id: "u18-erkek",
          name: "U18 Erkek Basketbol Takımı",
          ageRange: "2009 - 2010 Doğumlular",
          league: "U18 Erkekler Bölge Ligi (A Grubu Lideri)",
          summary: "Bölge şampiyonasında kulübümüzü temsil eden yarışmacı A Genç kadromuz; haftada 4 gün parke, şut ve kuvvet-kondisyon antrenmanı yapmaktadır."
        },
        {
          id: "u16-erkek",
          name: "U16 Erkek Gelişim Takımı",
          ageRange: "2011 - 2012 Doğumlular",
          league: "U16 Erkekler Gelişim Ligi",
          summary: "Bireysel fundamental, ikili oyun okuma ve tam saha baskılı savunma geçişlerine odaklanan performans grubumuz."
        },
        {
          id: "u14-akademi",
          name: "U14 & U12 Basketbol Akademi",
          ageRange: "2013 - 2016 Doğumlular",
          league: "Altyapı Şenlik & Gelişim Grupları",
          summary: "Top hakimiyeti, pas açıları, turnike adımlamaları ve takım ruhunu oyun temelli drillerle kazandıran temel akademi gruplarımız."
        }
      ],
      roster: [
        { no: "4", name: "Kerem Arslan", pos: "Oyun Kurucu (PG)", team: "U18 Erkek Basketbol", height: "184 cm", birth: "2009", stats: "14.8 Sayı • 7.2 Asist", role: "Takım Kaptanı" },
        { no: "7", name: "Ege Çelik", pos: "Şutör Gard (SG)", team: "U18 Erkek Basketbol", height: "188 cm", birth: "2009", stats: "18.4 Sayı • %41 Üçlük", role: "İlk 5" },
        { no: "10", name: "Arda Kaya", pos: "Kısa Forvet (SF)", team: "U18 Erkek Basketbol", height: "192 cm", birth: "2009", stats: "13.1 Sayı • 6.4 Ribaund", role: "İlk 5" },
        { no: "14", name: "Mert Özkan", pos: "Uzun Forvet (PF)", team: "U18 Erkek Basketbol", height: "197 cm", birth: "2009", stats: "11.6 Sayı • 9.1 Ribaund", role: "İlk 5" },
        { no: "23", name: "Burak Şahin", pos: "Pivot (C)", team: "U18 Erkek Basketbol", height: "202 cm", birth: "2009", stats: "12.9 Sayı • 10.8 Ribaund • 2.1 Blok", role: "İlk 5" },
        { no: "5", name: "Caner Yıldız", pos: "Oyun Kurucu (PG)", team: "U18 Erkek Basketbol", height: "181 cm", birth: "2010", stats: "7.5 Sayı • 4.6 Asist", role: "Rotasyon" },
        { no: "11", name: "Kaan Aydın", pos: "Şutör Gard (SG)", team: "U18 Erkek Basketbol", height: "186 cm", birth: "2010", stats: "8.2 Sayı • 2.9 Ribaund", role: "Rotasyon" },
        { no: "21", name: "Doruk Polat", pos: "Uzun Forvet (PF)", team: "U16 Erkek Gelişim", height: "191 cm", birth: "2011", stats: "15.2 Sayı • 8.5 Ribaund", role: "U16 Kaptanı" },
        { no: "8", name: "Tuna Koç", pos: "Gard (G)", team: "U16 Erkek Gelişim", height: "178 cm", birth: "2011", stats: "13.4 Sayı • 5.8 Asist", role: "Aktif Kadro" },
        { no: "33", name: "Yiğit Aksoy", pos: "Forvet (F)", team: "U14 Akademi", height: "173 cm", birth: "2013", stats: "Gelişim Grubu", role: "Akademi" }
      ],
      schedule: [
        { day: "Salı", time: "18:00 – 19:30", group: "U18 Erkek Basketbol", focus: "Taktik Hücum & Yarı Saha Savunma", venue: "Final Okulları Spor Salonu" },
        { day: "Çarşamba", time: "17:00 – 18:30", group: "U16 Erkek Gelişim", focus: "Fundamental & Şut İstasyonları", venue: "Final Okulları Spor Salonu" },
        { day: "Perşembe", time: "18:00 – 19:30", group: "U18 Erkek Basketbol", focus: "Geçiş Oyunu & Maç Hazırlığı", venue: "Final Okulları Spor Salonu" },
        { day: "Cuma", time: "19:00 – 20:15", group: "U16 Erkek Gelişim", focus: "Beşe Beş Set & Kondisyon", venue: "Final Okulları Spor Salonu" },
        { day: "Cumartesi", time: "10:00 – 12:00", group: "U12 & U14 Basketbol Akademi", focus: "Top Hakimiyeti, Pas & Oyun Bilgisi", venue: "Final Okulları Spor Salonu" },
        { day: "Pazar", time: "11:00 – 13:00", group: "Tüm Yarışmacı Gruplar", focus: "Şut İdmanı / Resmi Müsabaka Günü", venue: "Final Okulları Spor Salonu" }
      ]
    },

    voleybol: {
      key: "voleybol",
      name: "Voleybol",
      pageUrl: "voleybol.html",
      cardTheme: "navy",
      badge: "TVF KADIN & ALTYAPI",
      shortTeams: "Kadın Voleybol • Yıldız Kız • Küçük & Midi",
      heroImg: "galeri/kadin-voleybol-turnuva.jpg",
      fallbackImg: "galeri/musabaka-kadin-voleybol.jpg",
      tagline: "Yüksek Blok, Kusursuz Manşet, Yenilmez Takım Ruhu",
      description: "Prime Nova Voleybol Şubesi; Kadın Voleybol A Takımımız başta olmak üzere Yıldız, Küçük ve Midi Kız takımlarıyla yüksek tempolu servis-karşılama sistemi, dikey sıçrama gelişimi ve takım senkronizasyonu üzerine uzmanlaşmıştır.",
      headCoach: "Başantrenör Selin Karaca (TVF 3. Kademe Kıdemli Antrenör)",
      assistantCoach: "Yard. Antrenör Büşra Tekin (Altyapı & Atletik Performans)",
      subTeams: [
        {
          id: "kadin-a",
          name: "Kadın Voleybol A Takımı",
          ageRange: "A Takım & Genç Kızlar",
          league: "Kadınlar Bölgesel Voleybol Ligi (8/8 Namağlup Lider)",
          summary: "Bölge liginde oynadığı 8 maçın tamamını kazanarak rakiplerine yalnızca 3 set veren A takımımız, üst lig hedefiyle mücadele ediyor."
        },
        {
          id: "yildiz-kiz",
          name: "Yıldız Kız Voleybol (U16)",
          ageRange: "2011 - 2012 Doğumlular",
          league: "Yıldız Kızlar İl Şampiyonası",
          summary: "Smaç adımlaması, blok zamanlaması ve 5-1 oyun sistemine tam geçiş eğitimi alan yarışmacı altyapı takımımız."
        },
        {
          id: "midi-mini",
          name: "Küçük, Midi & Mini Voleybol",
          ageRange: "2013 - 2018 Doğumlular",
          league: "TVF Festival & Gelişim Etabı",
          summary: "Parmak pas, manşet tekniği, servis koordinasyonu ve voleybol sevgisini kazandıran temel spor okulu gruplarımız."
        }
      ],
      roster: [
        { no: "1", name: "Zeynep Yılmaz", pos: "Pasör", team: "Kadın Voleybol A", height: "179 cm", birth: "2005", stats: "%54 Hücum Organizasyonu • 14 Ace", role: "Takım Kaptanı" },
        { no: "5", name: "Elif Demirci", pos: "Smaçör", team: "Kadın Voleybol A", height: "184 cm", birth: "2006", stats: "16.2 Sayı/Maç • %61 Manşet", role: "İlk 6" },
        { no: "9", name: "Defne Korkmaz", pos: "Orta Oyuncu", team: "Kadın Voleybol A", height: "188 cm", birth: "2006", stats: "3.4 Blok/Maç • %58 Hücum", role: "İlk 6" },
        { no: "12", name: "Melis Çetin", pos: "Pasör Çaprazı", team: "Kadın Voleybol A", height: "186 cm", birth: "2005", stats: "19.5 Sayı/Maç • En Skorer", role: "İlk 6" },
        { no: "18", name: "İrem Doğan", pos: "Libero", team: "Kadın Voleybol A", height: "169 cm", birth: "2007", stats: "%74 Pozitif Karşılama", role: "Libero" },
        { no: "7", name: "Ceren Aktaş", pos: "Smaçör", team: "Kadın Voleybol A", height: "181 cm", birth: "2007", stats: "11.4 Sayı/Maç • 11 Ace", role: "İlk 6" },
        { no: "15", name: "Azra Güneş", pos: "Orta Oyuncu", team: "Kadın Voleybol A", height: "185 cm", birth: "2008", stats: "2.8 Blok/Maç", role: "İlk 6" },
        { no: "3", name: "Nehir Yavuz", pos: "Pasör", team: "Yıldız Kız Voleybol", height: "174 cm", birth: "2011", stats: "U16 Kaptanı", role: "Yıldız Kadro" },
        { no: "14", name: "Ecrin Şen", pos: "Smaçör", team: "Yıldız Kız Voleybol", height: "178 cm", birth: "2011", stats: "14.1 Sayı/Maç", role: "Yıldız Kadro" }
      ],
      schedule: [
        { day: "Pazartesi", time: "18:30 – 20:00", group: "Kadın Voleybol A Takımı", focus: "Servis-Karşılama & Hücum Varyasyonları", venue: "Final Okulları Spor Salonu" },
        { day: "Çarşamba", time: "18:30 – 20:00", group: "Kadın Voleybol A Takımı", focus: "Blok-Defans Kurgusu & Maç Taktikleri", venue: "Final Okulları Spor Salonu" },
        { day: "Cuma", time: "17:30 – 19:00", group: "Yıldız & Küçük Kız Voleybol", focus: "5-1 Sistem Geçişi & Smaç Tekniği", venue: "Final Okulları Spor Salonu" },
        { day: "Cumartesi", time: "13:00 – 15:00", group: "Midi & Mini Voleybol Akademi", focus: "Temel Manşet, Parmak Pas & Koordinasyon", venue: "Final Okulları Spor Salonu" },
        { day: "Pazar", time: "14:00 – 15:30", group: "Yıldız Kız & A Takım Seçme", focus: "Maç Günü / Hafta Sonu Ek Teknik İdman", venue: "Final Okulları Spor Salonu" }
      ]
    },

    gymball: {
      key: "gymball",
      name: "GYMball",
      pageUrl: "gymball.html",
      cardTheme: "orange",
      badge: "TEMEL HAREKET & KOORDİNASYON",
      shortTeams: "Minikler (6-8) • Gelişim (9-10) • Koordinasyon (11-12)",
      heroImg: "galeri/antrenman-gymball-gelisim.jpg",
      fallbackImg: "galeri/afis-2026-27-forma-destek-paketi.jpg",
      tagline: "Denge, Esneklik, Çeviklik ve Çok Yönlü Atletik Temel",
      description: "Prime Nova GYMball Şubesi; 6-12 yaş çocuklarda core stabilizasyonu, propriosepsiyon (vücut farkındalığı), ritim-koordinasyon, esneklik ve reaksiyon hızını eğlenceli GYMball parkurlarıyla geliştirerek tüm branşlara sağlam bir atletik temel hazırlar.",
      headCoach: "Koordinatör Dr. Öğr. / Uzm. Nazlı Erdem (Çocuk Spor Bilimleri & Cimnastik)",
      assistantCoach: "Eğitmen Burcu Kılıç (Hareket Eğitimi & Denge Parkurları)",
      subTeams: [
        {
          id: "gymball-minik",
          name: "GYMball Minikler (6-8 Yaş)",
          ageRange: "6 - 8 Yaş Grubu",
          league: "Temel Motor Beceri & Oyun Parkuru",
          summary: "Büyük denge topları, renkli koordinasyon çemberleri ve ritmik egzersizlerle duruş düzgünlüğü ve esneklik kazandırır."
        },
        {
          id: "gymball-gelisim",
          name: "GYMball Denge & Çeviklik (9-10 Yaş)",
          ageRange: "9 - 10 Yaş Grubu",
          league: "Bölge Gelişim Festivali 1.’si",
          summary: "Çift top senkronizasyonu, dinamik denge, el-göz koordinasyonu ve takım parkur yarışmalarıyla çok yönlü gelişim."
        },
        {
          id: "gymball-ileri",
          name: "GYMball İleri Atletik Koordinasyon (11-12 Yaş)",
          ageRange: "11 - 12 Yaş Grubu",
          league: "Branşlara Geçiş & Performans Hazırlık",
          summary: "Core kuvveti, patlayıcı sıçrama iniş mekaniği ve sakatlık önleyici denge protokolleriyle yarışmacı branşlara hazırlık."
        }
      ],
      roster: [
        { no: "G-01", name: "Minikler A Grubu (16 Sporcu)", pos: "Temel Denge & Ritim", team: "6-8 Yaş", height: "45 cm GYMball", birth: "2018-2020", stats: "Kontenjan: 4 Kişi Açık", role: "Kayıt Açık" },
        { no: "G-02", name: "Minikler B Grubu (15 Sporcu)", pos: "Esneklik & Çeviklik", team: "6-8 Yaş", height: "45 cm GYMball", birth: "2018-2020", stats: "Kontenjan: 5 Kişi Açık", role: "Kayıt Açık" },
        { no: "G-03", name: "Gelişim Parkur Takımı (14 Sporcu)", pos: "Dinamik Koordinasyon", team: "9-10 Yaş", height: "55 cm GYMball", birth: "2016-2017", stats: "Festival Puanı: 96.4", role: "Festival Lideri" },
        { no: "G-04", name: "İleri Koordinasyon Grubu (14 Sporcu)", pos: "Core & Reaksiyon Hızı", team: "11-12 Yaş", height: "65 cm GYMball", birth: "2014-2015", stats: "Performans Grubu", role: "Aktif Grup" }
      ],
      schedule: [
        { day: "Salı", time: "16:30 – 17:45", group: "GYMball Minikler (6-8 Yaş)", focus: "Temel Denge, Postür & Esneklik Parkuru", venue: "Final Okulları Spor Salonu" },
        { day: "Perşembe", time: "16:30 – 17:45", group: "GYMball Gelişim (9-10 Yaş)", focus: "Ritim, Çift Top Koordinasyon & Çeviklik", venue: "Final Okulları Spor Salonu" },
        { day: "Cumartesi", time: "09:00 – 10:15", group: "Tüm GYMball Grupları (A/B/C)", focus: "Hafta Sonu Ana Koordinasyon & Parkur Etabı", venue: "Final Okulları Spor Salonu" },
        { day: "Pazar", time: "09:45 – 11:00", group: "İleri Koordinasyon (11-12 Yaş)", focus: "Core Kuvvet & Atletik Denge İstasyonu", venue: "Final Okulları Spor Salonu" }
      ]
    },

    tenis: {
      key: "tenis",
      name: "Tenis",
      pageUrl: "tenis.html",
      cardTheme: "navy",
      badge: "TTF AKADEMİ & PERFORMANS",
      shortTeams: "Performans (15+) • Yeşil Top (11-14) • Kırmızı/Turuncu Top",
      heroImg: "galeri/tenis-akademi-kort.jpg",
      fallbackImg: "galeri/tenis-akademi-kort.jpg",
      tagline: "Doğru Teknik, Taktik Sabır, Şampiyonluk Mentalitesi",
      description: "Prime Nova Tenis Şubesi; Uluslararası Tenis Federasyonu (ITF Play+Stay) kırmızı, turuncu ve yeşil top standartlarıyla çocuklara kort sevgisi aşılarken, 12-18 yaş performans oyuncularımızı bölge ve ulusal TTF turnuvalarına hazırlamaktadır.",
      headCoach: "Başantrenör Onur Soylu (TTF 3. Kademe Performans Antrenörü)",
      assistantCoach: "Kort Antrenörü Deniz Acar (ITF Play & Stay Çocuk Tenisi Uzmanı)",
      subTeams: [
        {
          id: "tenis-performans",
          name: "Performans & Turnuva Grubu (14-18 Yaş)",
          ageRange: "2008 - 2012 Doğumlular",
          league: "Bölge Kış Kupası & TTF Gençler Serisi",
          summary: "Maç içi taktik kurgusu, yüksek hızda servis-return, ayak çabukluğu ve mental dayanıklılık odaklı turnuva takımı."
        },
        {
          id: "yesil-top",
          name: "Yeşil Top Akademi (11-14 Yaş)",
          ageRange: "2012 - 2015 Doğumlular",
          league: "Akademi Ligi & İl Turnuvaları",
          summary: "Tam kort oyun geçişi, topspin forehand/backhand derinliği ve çiftler file önü oyununu geliştiren orta-ileri seviye grup."
        },
        {
          id: "kirmizi-turuncu",
          name: "Kırmızı & Turuncu Top (7-10 Yaş)",
          ageRange: "2016 - 2019 Doğumlular",
          league: "Minikler Kort Şenliği",
          summary: "Yaşa uygun düşük basınçlı toplar ve mini kort ölçüleriyle doğru raket tutuşu ve ralli alışkanlığı kazandıran başlangıç akademisi."
        }
      ],
      roster: [
        { no: "T-1", name: "Bora Yalçın", pos: "Tek Erkekler #1", team: "Performans (U18)", height: "183 cm", birth: "2009", stats: "Sezon: 14G - 2M • İlk Servis %68", role: "Turnuva Kaptanı" },
        { no: "T-2", name: "Lara Öztürk", pos: "Tek Kızlar #1", team: "Performans (U16)", height: "173 cm", birth: "2010", stats: "Sezon: 12G - 3M • Kış Kupası ÇF", role: "Turnuva Kadrosu" },
        { no: "T-3", name: "Kuzey Ergin", pos: "Tekler & Çiftler", team: "Performans (U16)", height: "179 cm", birth: "2010", stats: "Sezon: 10G - 4M", role: "Turnuva Kadrosu" },
        { no: "T-4", name: "Duru Şimşek", pos: "Yeşil Top #1", team: "Yeşil Top (U14)", height: "162 cm", birth: "2013", stats: "U14 İl Turnuvası Yarı Finalist", role: "Akademi Performans" },
        { no: "T-5", name: "Çınar Kurt", pos: "Yeşil Top #2", team: "Yeşil Top (U12)", height: "154 cm", birth: "2014", stats: "Akademi Klasman Lideri", role: "Akademi" },
        { no: "T-6", name: "Kırmızı & Turuncu Top Akademi", pos: "Başlangıç & Gelişim", team: "7-10 Yaş (22 Sporcu)", height: "Mini & Orta Kort", birth: "2016-2019", stats: "Yeni Dönem Kayıt Açık", role: "Kayıt Açık" }
      ],
      schedule: [
        { day: "Pazartesi", time: "17:00 – 18:30", group: "Yeşil Top Akademi (11-14 Yaş)", focus: "Forehand/Backhand Derinlik & Ralli", venue: "Final Okulları Kort Alanı" },
        { day: "Çarşamba", time: "17:00 – 18:30", group: "Performans & Turnuva Grubu", focus: "Servis, Return & Puan Kurgusu", venue: "Final Okulları Kort Alanı" },
        { day: "Cuma", time: "16:30 – 18:00", group: "Performans & Yeşil Top Ortak", focus: "Ayak Çabukluğu & File Önü Vole", venue: "Final Okulları Kort Alanı" },
        { day: "Cumartesi", time: "15:00 – 16:30", group: "Kırmızı & Turuncu Top (7-10 Yaş)", focus: "Raket Hakimiyeti & Mini Kort Maçları", venue: "Final Okulları Kort Alanı" },
        { day: "Pazar", time: "10:00 – 12:00", group: "Tüm Gruplar Sıralama Maçları", focus: "Setli Maç Pratiği & Turnuva Hazırlık", venue: "Final Okulları Kort Alanı" }
      ]
    }
  },

  // SportsPress Fikstür, Skor Kartları ve Puan Durumu
  sportsPress: {
    Basketbol: {
      leagueName: "U18 Erkek Basketbol Bölge Ligi — A Grubu",
      playedMatches: [
        { date: "29 Kasım 2026", home: "Prime Nova SK", away: "Selçuklu Basket", score: "84 - 69", periods: "22-16, 21-18, 20-19, 21-16", venue: "Final Okulları Spor Salonu", status: "GALİBİYET", isWin: true },
        { date: "22 Kasım 2026", home: "Başkent Akademi", away: "Prime Nova SK", score: "64 - 78", periods: "15-20, 18-19, 14-21, 17-18", venue: "Atatürk Spor Salonu", status: "GALİBİYET", isWin: true },
        { date: "15 Kasım 2026", home: "Prime Nova SK", away: "Meram Gençlik", score: "79 - 66", periods: "19-17, 23-14, 18-18, 19-17", venue: "Final Okulları Spor Salonu", status: "GALİBİYET", isWin: true }
      ],
      upcomingMatches: [
        { date: "06 Aralık 2026, Pazar", time: "18:30", home: "Prime Nova SK", away: "Anadolu Kartalları", venue: "Final Okulları Spor Salonu", tag: "Liderlik Maçı • 10. Hafta" },
        { date: "13 Aralık 2026, Pazar", time: "17:00", home: "Karatay Yıldızları", away: "Prime Nova SK", venue: "Karatay Spor Salonu", tag: "Lig 11. Hafta" },
        { date: "20 Aralık 2026, Pazar", time: "19:00", home: "Prime Nova SK", away: "Ege Akademi SK", venue: "Final Okulları Spor Salonu", tag: "Kış Kupası Özel Maç" }
      ],
      standings: [
        { pos: 1, team: "Prime Nova SK", o: 9, g: 8, m: 1, av: "+118 (712-594)", p: 17, highlight: true },
        { pos: 2, team: "Anadolu Kartalları", o: 9, g: 7, m: 2, av: "+74 (680-606)", p: 16 },
        { pos: 3, team: "Selçuklu Basket", o: 9, g: 6, m: 3, av: "+42 (655-613)", p: 15 },
        { pos: 4, team: "Meram Gençlik", o: 9, g: 5, m: 4, av: "+11 (620-609)", p: 14 },
        { pos: 5, team: "Başkent Akademi", o: 9, g: 3, m: 6, av: "-39 (589-628)", p: 12 },
        { pos: 6, team: "Karatay Yıldızları", o: 9, g: 1, m: 8, av: "-114 (530-644)", p: 10 }
      ]
    },

    Voleybol: {
      leagueName: "Kadın Voleybol Bölge Ligi — 1. Grup",
      playedMatches: [
        { date: "28 Kasım 2026", home: "Prime Nova SK", away: "Konya Voleybol", score: "3 - 0", periods: "25-17, 25-19, 25-15", venue: "Final Okulları Spor Salonu", status: "GALİBİYET", isWin: true },
        { date: "21 Kasım 2026", home: "Ege Yıldızları", away: "Prime Nova SK", score: "1 - 3", periods: "21-25, 25-23, 16-25, 18-25", venue: "Merkez Spor Salonu", status: "GALİBİYET", isWin: true },
        { date: "14 Kasım 2026", home: "Prime Nova SK", away: "İç Anadolu SK", score: "3 - 0", periods: "25-14, 25-18, 25-20", venue: "Final Okulları Spor Salonu", status: "GALİBİYET", isWin: true }
      ],
      upcomingMatches: [
        { date: "05 Aralık 2026, Cumartesi", time: "16:00", home: "Prime Nova SK", away: "Akdeniz Akademi", venue: "Final Okulları Spor Salonu", tag: "Zirve Maçı • 9. Hafta" },
        { date: "12 Aralık 2026, Cumartesi", time: "15:30", home: "Toros Voleybol", away: "Prime Nova SK", venue: "Selçuklu Salonu", tag: "Lig 10. Hafta" },
        { date: "19 Aralık 2026, Cumartesi", time: "17:00", home: "Prime Nova SK", away: "Anadolu Efes Altyapı Karması", venue: "Final Okulları Spor Salonu", tag: "Yıl Sonu Turnuvası" }
      ],
      standings: [
        { pos: 1, team: "Prime Nova SK", o: 8, g: 8, m: 0, av: "24 - 3 Set", p: 23, highlight: true },
        { pos: 2, team: "Akdeniz Akademi", o: 8, g: 6, m: 2, av: "20 - 9 Set", p: 18 },
        { pos: 3, team: "Konya Voleybol", o: 8, g: 5, m: 3, av: "17 - 12 Set", p: 15 },
        { pos: 4, team: "İç Anadolu SK", o: 8, g: 3, m: 5, av: "12 - 17 Set", p: 9 },
        { pos: 5, team: "Ege Yıldızları", o: 8, g: 2, m: 6, av: "8 - 20 Set", p: 6 },
        { pos: 6, team: "Toros Voleybol", o: 8, g: 0, m: 8, av: "3 - 24 Set", p: 1 }
      ]
    },

    GYMball: {
      leagueName: "GYMball Bölge Gelişim & Koordinasyon Festivali",
      playedMatches: [
        { date: "25 Kasım 2026", home: "Prime Nova GYMball", away: "Bölge Gelişim Etabı (8 Kulüp)", score: "96.4 Puan", periods: "Denge: 32.4 • Ritim: 31.8 • Çeviklik: 32.2", venue: "Final Okulları Spor Salonu", status: "1. SIRA", isWin: true },
        { date: "08 Kasım 2026", home: "Prime Nova Minikler", away: "Sonbahar Hareket Şenliği", score: "Tam Parkur", periods: "Altın Gelişim Sertifikası", venue: "Final Okulları Spor Salonu", status: "TAMAMLANDI", isWin: true }
      ],
      upcomingMatches: [
        { date: "12 Aralık 2026, Cumartesi", time: "10:30", home: "Prime Nova GYMball", away: "Kış Koordinasyon & Denge Şenliği", venue: "Final Okulları Spor Salonu", tag: "Salon Festivali" },
        { date: "26 Aralık 2026, Cumartesi", time: "11:00", home: "Prime Nova GYMball", away: "Veli Katılımlı Açık Parkur Günü", venue: "Final Okulları Spor Salonu", tag: "Özel Etkinlik" }
      ],
      standings: [
        { pos: 1, team: "Prime Nova GYMball", o: 4, g: 4, m: 0, av: "96.4 Ort. Puan", p: 12, highlight: true },
        { pos: 2, team: "Genç Adımlar Cimnastik", o: 4, g: 3, m: 1, av: "91.8 Ort. Puan", p: 9 },
        { pos: 3, team: "Anadolu Hareket Akademi", o: 4, g: 2, m: 2, av: "88.5 Ort. Puan", p: 6 },
        { pos: 4, team: "Zirve Çocuk Spor", o: 4, g: 1, m: 3, av: "84.0 Ort. Puan", p: 3 }
      ]
    },

    Tenis: {
      leagueName: "TTF Kış Kupası & Bölge Takımlar Tenis Serisi",
      playedMatches: [
        { date: "27 Kasım 2026", home: "Prime Nova Tenis", away: "Meram Kort SK", score: "2 - 0", periods: "Tekler: 6-3, 6-4 • Çiftler: 6-2, 6-4", venue: "Final Okulları Kort Alanı", status: "GALİBİYET", isWin: true },
        { date: "18 Kasım 2026", home: "Selçuklu Tenis", away: "Prime Nova Tenis", score: "1 - 2", periods: "Tekler: 4-6, 6-2 • Çiftler: 5-7, 4-6", venue: "Merkez Kortları", status: "GALİBİYET", isWin: true }
      ],
      upcomingMatches: [
        { date: "08 Aralık 2026, Salı", time: "15:00", home: "Prime Nova Tenis", away: "Bölge Kış Kupası Çeyrek Final", venue: "Final Okulları Kort Alanı", tag: "Turnuva ÇF" },
        { date: "15 Aralık 2026, Salı", time: "14:30", home: "Prime Nova Akademi", away: "Yeşil Top Kış Sıralama Turnuvası", venue: "Final Okulları Kort Alanı", tag: "Akademi Turnuvası" }
      ],
      standings: [
        { pos: 1, team: "Prime Nova Tenis", o: 6, g: 5, m: 1, av: "+14 Set Averajı", p: 15, highlight: true },
        { pos: 2, team: "Meram Kort SK", o: 6, g: 4, m: 2, av: "+8 Set Averajı", p: 12 },
        { pos: 3, team: "Selçuklu Tenis", o: 6, g: 3, m: 3, av: "+1 Set Averajı", p: 9 },
        { pos: 4, team: "Kampüs Raket SK", o: 6, g: 0, m: 6, av: "-23 Set Averajı", p: 0 }
      ]
    }
  },

  // The Events Calendar — Salon Programı & Özel Turnuva Günleri
  eventsCalendar: [
    { id: "ev1", day: "05", month: "ARA", fullDate: "05 Aralık 2026, Cumartesi", time: "16:00 – 18:00", title: "Kadın Voleybol Zirve Maçı: Prime Nova SK vs Akdeniz Akademi", branch: "Voleybol", type: "Resmi Müsabaka", venue: "Final Okulları Spor Salonu" },
    { id: "ev2", day: "06", month: "ARA", fullDate: "06 Aralık 2026, Pazar", time: "18:30 – 20:15", title: "U18 Erkek Basketbol Liderlik Maçı: Prime Nova SK vs Anadolu Kartalları", branch: "Basketbol", type: "Resmi Müsabaka", venue: "Final Okulları Spor Salonu" },
    { id: "ev3", day: "08", month: "ARA", fullDate: "08 Aralık 2026, Salı", time: "15:00 – 17:30", title: "Bölge Kış Kupası Tenis Çeyrek Final Karşılaşmaları", branch: "Tenis", type: "Turnuva Günü", venue: "Final Okulları Kort Alanı" },
    { id: "ev4", day: "12", month: "ARA", fullDate: "12 Aralık 2026, Cumartesi", time: "10:30 – 12:30", title: "Prime Nova Kış Koordinasyon & GYMball Denge Şenliği", branch: "GYMball", type: "Özel Turnuva / Festival", venue: "Final Okulları Spor Salonu" },
    { id: "ev5", day: "13", month: "ARA", fullDate: "13 Aralık 2026, Pazar", time: "11:00 – 14:00", title: "Yeni Sporcu Adayları Ücretsiz Seviye Tespit & Ölçüm Antrenmanı", branch: "Tüm Branşlar", type: "Ön Kayıt / Seçme", venue: "Final Okulları Spor Salonu" },
    { id: "ev6", day: "19", month: "ARA", fullDate: "19 Aralık 2026, Cumartesi", time: "17:00 – 19:30", title: "Yıl Sonu Kadın Voleybol Davet Turnuvası", branch: "Voleybol", type: "Turnuva Günü", venue: "Final Okulları Spor Salonu" },
    { id: "ev7", day: "20", month: "ARA", fullDate: "20 Aralık 2026, Pazar", time: "19:00 – 21:00", title: "U18 & U16 Basketbol Kış Kupası Final Etabı", branch: "Basketbol", type: "Turnuva Günü", venue: "Final Okulları Spor Salonu" },
    { id: "ev8", day: "26", month: "ARA", fullDate: "26 Aralık 2026, Cumartesi", time: "11:00 – 13:00", title: "Veli Katılımlı GYMball & Mini Tenis Gelişim Gösterisi", branch: "GYMball", type: "Salon Etkinliği", venue: "Final Okulları Spor Salonu" }
  ],

  // Haberler & Duyurular
  news: [
    {
      id: "n1",
      category: "Turnuva Sonuçları",
      date: "01 Aralık 2026",
      img: "galeri/musabaka-u18-erkek-basketbol.jpg",
      fallbackImg: "galeri/musabaka-u18-erkek-basketbol.jpg",
      title: "U18 Erkek Basketbol Takımımız 84-69’luk Galibiyetle Lider!",
      summary: "Final Okulları Spor Salonu’nda oynanan 9. hafta mücadelesinde yüksek tempolu tam saha savunmamız 15 sayılık farkı getirdi.",
      content: "Prime Nova U18 Erkek Basketbol Takımımız, 9. hafta karşılaşmasında Selçuklu Basket’i 84-69 mağlup ederek 9 maçta 8 galibiyetle liderliğini perçinledi. Ege Çelik 21 sayı, Burak Şahin 16 sayı ve 12 ribaund ile double-double yaparken kaptan Kerem Arslan 9 asistle hücumu yönetti. Sıradaki maçımız 6 Aralık Pazar saat 18:30’da Final Okulları Spor Salonu’nda oynanacak."
    },
    {
      id: "n2",
      category: "Antrenman Programı",
      date: "30 Kasım 2026",
      img: "galeri/antrenman-gymball-gelisim.jpg",
      fallbackImg: "galeri/musabaka-kadin-voleybol.jpg",
      title: "DUYURU: Aralık Ayı Salon Antrenman Saatleri Güncellemesi",
      summary: "Final Okulları Spor Salonu kış turnuvası takvimi nedeniyle Cumartesi GYMball ve Voleybol altyapı saatlerinde düzenleme yapıldı.",
      content: "Değerli velilerimiz ve sporcularımız; Aralık ayı müsabaka yoğunluğu sebebiyle Final Okulları Spor Salonu Cumartesi seanslarımız GYMball grupları için 09:00–10:15, Basketbol Akademi için 10:00–12:00 ve Voleybol Midi/Mini grupları için 13:00–15:00 olarak güncellenmiştir. Detaylı bilgi için +90 533 121 66 82 hattımızdan bize ulaşabilirsiniz."
    },
    {
      id: "n3",
      category: "Turnuva Sonuçları",
      date: "28 Kasım 2026",
      img: "galeri/kadin-voleybol-turnuva.jpg",
      fallbackImg: "galeri/musabaka-kadin-voleybol.jpg",
      title: "Kadın Voleybol Takımımızdan 8’de 8 Namağlup Seri: 3-0!",
      summary: "Etkili servis serileri ve geçilmez blok kurgusuyla oynayan Kadın Voleybol ekibimiz liderliğini kayıpsız sürdürdü.",
      content: "Kadın Voleybol A Takımımız, Final Okulları Spor Salonu’nda ağırladığı rakibini 25-17, 25-19 ve 25-15’lik setlerle 3-0 mağlup etti. Pasör çaprazımız Melis Çetin 19 sayıyla maçın en skorer ismi olurken, tüm taraftarlarımıza destekleri için teşekkür ederiz."
    },
    {
      id: "n4",
      category: "Kulüp Haberleri",
      date: "26 Kasım 2026",
      img: "galeri/afis-2026-27-forma-destek-paketi.jpg",
      fallbackImg: "galeri/afis-2026-27-forma-destek-paketi.jpg",
      title: "Final Okulları ile Resmi Eğitim ve Antrenman Salonu İş Birliği",
      summary: "Tüm branşlarımızın salon antrenmanları ve gelişim ölçümleri Final Okulları Spor Salonu’nda hız kesmeden sürüyor.",
      content: "Prime Nova Spor Kulübü ile ana eğitim ve salon sponsorumuz Final Okulları arasındaki güçlü iş birliği kapsamında Basketbol, Voleybol, GYMball ve Tenis şubelerimiz modern kampüs spor tesislerinde güvenli ve yüksek standartlı çalışma ortamından yararlanmaktadır."
    },
    {
      id: "n5",
      category: "Turnuva Sonuçları",
      date: "24 Kasım 2026",
      img: "galeri/tenis-akademi-kort.jpg",
      fallbackImg: "galeri/tenis-akademi-kort.jpg",
      title: "Tenis Performans Ekibimiz Kış Kupasında Çeyrek Finalde!",
      summary: "Tekler ve çiftler maçlarında 2-0’lık net skor elde eden tenisçilerimiz adlarını son 8 takım arasına yazdırdı.",
      content: "Final Okulları Kort Alanı’nda oynanan Kış Kupası eleme serisinde Bora Yalçın ve Lara Öztürk tekler maçlarını set vermeden kazanarak Prime Nova Tenis Şubemizi çeyrek finale taşıdı."
    },
    {
      id: "n6",
      category: "Antrenman Programı",
      date: "20 Kasım 2026",
      img: "galeri/musabaka-kadin-voleybol.jpg",
      fallbackImg: "galeri/musabaka-kadin-voleybol.jpg",
      title: "2026-2027 Kış Dönemi Seviye Tespit ve Deneme Antrenmanları",
      summary: "6-18 yaş grubu sporcu adayları için Ön Kayıt Formu üzerinden ücretsiz deneme seansı başvuruları açıldı.",
      content: "Sporcu adaylarımız web sitemizdeki Ön Kayıt sayfasından yaş grubu, boy-kilo ve branş tercihlerini ileterek Final Okulları Spor Salonu’ndaki deneme antrenmanlarımıza katılabilirler."
    }
  ],

  // Kurumsal: Teknik Kadro & Antrenörler
  coaches: [
    {
      name: "Murat Demir",
      role: "Basketbol Başantrenörü & Altyapı Koordinatörü",
      branch: "Basketbol",
      license: "TBF Kıdemli Kademe Lisanslı • 14 Yıl Deneyim",
      bio: "U18 Erkek Basketbol ve altyapı yaş gruplarında temel teknik, tam saha geçiş hücumu ve bireysel oyuncu gelişimi programlarını yönetmektedir."
    },
    {
      name: "Selin Karaca",
      role: "Voleybol Şube Başantrenörü",
      branch: "Voleybol",
      license: "TVF 3. Kademe Antrenör • Eski Profesyonel Sporcu",
      bio: "Kadın Voleybol A Takımı ve Yıldız Kızlar kategorilerinde modern servis-karşılama ve blok-defans sistemlerinin kurucusudur."
    },
    {
      name: "Nazlı Erdem",
      role: "GYMball & Çocuk Hareket Eğitimi Koordinatörü",
      branch: "GYMball",
      license: "Spor Bilimleri Fakültesi Mezunu • Pedagojik Formasyon",
      bio: "6-12 yaş çocuklarda proprioseptif denge, postür gelişimi, esneklik ve çoklu motor beceri parkurlarını koordine etmektedir."
    },
    {
      name: "Onur Soylu",
      role: "Tenis Başantrenörü & Turnuva Direktörü",
      branch: "Tenis",
      license: "TTF 3. Kademe & ITF Play+Stay Sertifikalı",
      bio: "Kırmızı-turuncu-yeşil top akademi sisteminden ulusal gençler performans turnuva oyuncularına kadar kort eğitimini yönetmektedir."
    },
    {
      name: "Emre Yılmaz",
      role: "Atletik Performans & Kondisyon Antrenörü",
      branch: "Tüm Branşlar",
      license: "Atletik Performans & Antrenman Bilimi Uzmanı",
      bio: "Sporcularımızın boy-kilo gelişim takibi, dikey sıçrama, çeviklik testleri ve sakatlık önleyici kuvvet programlarından sorumludur."
    },
    {
      name: "Büşra Tekin",
      role: "Voleybol & GYMball Altyapı Antrenörü",
      branch: "Voleybol / GYMball",
      license: "TVF 2. Kademe Antrenör",
      bio: "Mini-Midi voleybol spor okulları ve hafta sonu GYMball koordinasyon gruplarının saha içi gelişimini yürütmektedir."
    }
  ],

  // Kurumsal: Kulüp Tüzüğü Maddeleri
  charterArticles: [
    { no: "Madde 1", title: "Kulübün Adı, Merkezi ve Renkleri", text: "Kulübün resmi adı 'Prime Nova Spor Kulübü'dür. Kulübün renkleri Lacivert (#0D2240) ve Turuncu (#F26522), resmi amblemi ise kanatlarını açmış baykuş ve yıldızlı Nova armasından oluşur. Antrenman ve faaliyet merkezi Final Okulları Spor Salonu’dur." },
    { no: "Madde 2", title: "Kuruluş Amacı ve Faaliyet İlkeleri", text: "7405 sayılı Spor Kulüpleri ve Spor Federasyonları Kanunu çerçevesinde; çocuk, genç ve yetişkin bireylerin fiziksel, zihinsel ve ahlaki gelişimlerine katkı sağlamak, Atatürk ilkeleri ve fair-play ruhuna bağlı lisanslı sporcular yetiştirmek amacıyla kurulmuştur." },
    { no: "Madde 3", title: "Aktif Spor Branşları ve Şubeler", text: "Kulüp; Basketbol, Voleybol, GYMball (Temel Hareket ve Koordinasyon) ve Tenis branşlarında spor okulu, akademi ve yarışmacı lig takımları kurar; ilgili federasyonların resmi müsabaka ve turnuvalarına katılır." },
    { no: "Madde 4", title: "Üyelik Şartları, Hak ve Yükümlülükler", text: "Medeni hakları kullanma ehliyetine sahip, tüzük ilkelerini benimseyen ve 7405 sayılı Kanun’da belirtilen engelleri taşımayan gerçek kişiler Yönetim Kurulu kararıyla kulübe üye olabilir. Her üyenin Genel Kurulda bir oy hakkı vardır." },
    { no: "Madde 5", title: "Kulüp Organları", text: "Kulübün zorunlu organları; Genel Kurul, Yönetim Kurulu ve Denetim Kurulu’dur. İhtiyaç halinde Teknik Kurul, Disiplin Kurulu ve Altyapı Gelişim Kurulu oluşturulur." },
    { no: "Madde 6", title: "Genel Kurul Toplantıları", text: "Olağan Genel Kurul iki yılda bir toplanır. Yönetim ve Denetim Kurulu raporlarının ibrası, bütçe onayı, tüzük değişiklikleri ve organ seçimleri şeffaflık ilkesiyle Genel Kurul tarafından karara bağlanır." },
    { no: "Madde 7", title: "Sporcu Sağlığı, Güvenliği ve Çocuk Koruma İlkeleri", text: "Kulüp bünyesindeki tüm altyapı sporcularının periyodik fiziksel ölçümleri (boy, kilo, esneklik) kayıt altına alınır; güvenli spor ortamı, veli bilgilendirme şeffaflığı ve akademik başarıyla uyumlu antrenman saatleri esastır." },
    { no: "Madde 8", title: "Mali Hükümler ve Denetim", text: "Kulüp gelirleri; üye aidatları, spor okulu ödentileri, sponsorluk anlaşmaları (Final Okulları eğitim/salon iş birliği vb.), bağışlar ve etkinlik gelirlerinden oluşur. Tüm gelir ve giderler yasal defterlerde izlenir ve Denetim Kurulu tarafından denetlenir." }
  ],

  facilities: [
    {
      name: "Final Okulları Spor Salonu",
      badge: "Ana Antrenman & Maç Salonu",
      img: "galeri/musabaka-u18-erkek-basketbol.jpg",
      fallbackImg: "galeri/musabaka-u18-erkek-basketbol.jpg",
      desc: "Basketbol, Voleybol ve GYMball şubelerimizin tüm antrenman ve iç saha müsabakalarını gerçekleştirdiği modern parke zeminli kampüs spor salonu."
    },
    {
      name: "Final Okulları Tenis Kortları",
      badge: "Akademi & Turnuva Kortları",
      img: "galeri/tenis-akademi-kort.jpg",
      fallbackImg: "galeri/tenis-akademi-kort.jpg",
      desc: "ITF Play+Stay mini/orta kort çizgileri ve tam saha performans maçlarına uygun, aydınlatmalı modern tenis kort alanı."
    },
    {
      name: "GYMball Koordinasyon & Gelişim Alanı",
      badge: "6-12 Yaş Motor Beceri",
      img: "galeri/antrenman-gymball-gelisim.jpg",
      fallbackImg: "galeri/musabaka-kadin-voleybol.jpg",
      desc: "Çocukların güvenle çalıştığı yumuşak zeminli denge topları, çeviklik merdivenleri ve proprioseptif parkur istasyonları."
    },
    {
      name: "Prime Nova Kayıt & Veli İletişim Ofisi",
      badge: "+90 533 121 66 82",
      img: "galeri/afis-2026-27-forma-destek-paketi.jpg",
      fallbackImg: "galeri/afis-2026-27-forma-destek-paketi.jpg",
      desc: "Final Okulları kampüsü içerisinde sporcu ön kayıt görüşmeleri, resmi forma/malzeme temini ve veli bilgilendirme merkezi."
    }
  ],

  sponsors: [
    { name: "FİNAL OKULLARI", role: "Ana Eğitim & Antrenman Salonu Sponsoru", primary: true, url: "https://maps.app.goo.gl/t3p4Ksqc9mzers7J6" },
    { name: "PRİME SAĞLIK", role: "Sporcu Sağlığı & Fizyoterapi Partneri", primary: false, url: "kurumsal.html#sponsorlar" },
    { name: "NOVA AKADEMİ", role: "Altyapı Gelişim Programı", primary: false, url: "on-kayit.html" },
    { name: "AEROX SPORT", role: "Teknik Ekipman & Forma Partneri", primary: false, url: "galeri.html" },
    { name: "ZİRVE ENERJİ", role: "Turnuva & Altyapı Destekçisi", primary: false, url: "fikstur.html" }
  ],

  anthemLyrics: `Karanlıktan doğduk biz, ateşle yoğrulduk
Her adımda inançla yeniden kuruldu bu yol
Bir hayal değil artık, gerçek oluyor bugün
Nova yükseliyor, duyuyor musun?

Kalbimiz sahada, gözümüz zirvede
Pes etmek yok bize, yazılmış kaderde
Bu şehir bizimle, bu arma bizimle
Şimdi herkes duysun!

NOVA! NOVA! Zirve bizim!
Yıkılsa da dünya biz hep dimdik
Şampiyonluk yolunda durmak yok
Bu takım efsane, adı Novaspor!

NOVA! NOVA! Yazılır tarih
Her maçta yeniden doğar bu ruh
Bayrağı kaldır, haykır şimdi
Şampiyon Nova, şampiyon biziz!`
};
