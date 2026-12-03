// Prime Nova Spor Kulübü — Tam Kapsamlı Türkçe / İngilizce Dil ve Veri Yerelleştirme Modülü
(function () {
  const UI_STRINGS = {
    tr: {
      // Ortak Header & Footer
      openRegBadge: "ÖN KAYIT AÇIK",
      topTickerText: "Prime Nova Spor Kulübü Basketbol, Voleybol, GYMball ve Tenis 2026-2027 Sporcu Ön Kayıtları Başladı! • Antrenman Salonu: Final Okulları • İletişim: +90 533 121 66 82",
      topTickerCta: "Başvuru için tıklayın →",
      clubFullSub: "Prime Nova Spor Kulübü",
      navHome: "Ana Sayfa",
      navNews: "Haberler",
      navBranches: "Branşlar",
      navFixtures: "Fikstür & Puan",
      navGallery: "Galeri",
      navClub: "Kurumsal",
      navRegister: "Ön Kayıt / İletişim",
      ddBasketName: "Basketbol",
      ddBasketSub: "U18 Erkek • U16 • Akademi",
      ddVolleyName: "Voleybol",
      ddVolleySub: "Kadın A • Yıldız • Midi",
      ddGymName: "GYMball",
      ddGymSub: "6-12 Yaş Denge & Gelişim",
      ddTennisName: "Tenis",
      ddTennisSub: "Performans & Kort Akademi",
      ddCoaches: "Teknik Kadro & Antrenörler",
      ddCharter: "Kulüp Tüzüğü",
      ddHistory: "Kulüp Tarihi & Vizyon",
      ddHall: "Antrenman Salonu (Final Okulları)",
      ddSponsors: "Sponsorlarımız",
      ddAnthem: "Kulüp Marşı & Sözleri",
      anthemBtnPlay: "Marş",
      anthemBtnPause: "Duraklat",
      anthemBtnTitle: "Prime Nova Resmi Marşını Dinle",
      mobFixtures: "Fikstür, Puan & Takvim",
      mobNews: "Haberler & Duyurular",
      mobGallery: "Galeri (Dosyadan Çek)",
      mobClub: "Kurumsal (Antrenörler & Tüzük)",
      mobRegister: "Sporcu Ön Kayıt & İletişim",
      bottomTickerText: "PRIME NOVA SPOR KULÜBÜ • Basketbol, Voleybol, GYMball ve Tenis Ön Kayıtları Devam Ediyor! • Antrenman Salonu: Final Okulları Spor Salonu • Tel: +90 533 121 66 82",
      footerBranchesList: "BASKETBOL • VOLEYBOL • GYMBALL • TENİS",
      footerSlogan: "#ZİRVEBİZİM",
      footerMainSponsorLabel: "Ana Sponsor & Antrenman Salonu",
      footerHallName: "Final Okulları Spor Salonu",
      footerPhonePrefix: "İletişim:",
      footerMapLink: "Google Haritalar Konumu →",
      footerCol1Title: "Branşlar & Takımlar",
      footerLinkBasket: "Basketbol (U18 Erkek & Altyapı)",
      footerLinkVolley: "Voleybol (Kadın A & Yıldız Kız)",
      footerLinkGym: "GYMball (6-12 Yaş Gelişim)",
      footerLinkTennis: "Tenis (Performans & Akademi)",
      footerLinkFixtures: "Fikstür, Skorlar & Puan Durumu",
      footerCol2Title: "Kurumsal",
      footerLinkCharter: "Kulüp Tüzüğü (7405 S.K.)",
      footerLinkCalendar: "Antrenman & Turnuva Takvimi",
      footerLinkCms: "⚙️ Haber Yönetim Paneli (CMS)",
      footerLinkWpArch: "Tema & Spor Modülleri Mimarisi",
      footerCol3Title: "Medya, Taraftar & Kayıt",
      footerLinkGallery: "Fotoğraf & Video Galerisi (Dosyadan Çek)",
      footerLinkRegForm: "Sporcu Adayı Ön Kayıt Formu",
      footerLinkMap: "Final Okulları Salon Haritası",
      footerLinkSupport: "Nova Özel Destek Paketi",
      footerLinkMember: "Taraftar & Üyelik Başvurusu",
      footerLinkVol: "Gönüllü Ekibe Katıl",
      footerLinkAnthem: "Resmi Kulüp Marşı & Sözleri",
      footerCopyright: "Tüm hakları saklıdır.",
      footerWaBtn: "WhatsApp İletişim",
      footerLocBtn: "Konum",
      floatPlayerTitle: "Şampiyon Nova • Resmi Marş",
      floatLyricsTip: "Marş Sözleri",
      toastLangChanged: "Dil Türkçe olarak ayarlandı.",

      // Ana Sayfa (index.html)
      homeScoreLabel: "MAÇ SKOR KARTLARI",
      tabBasket: "Basketbol",
      tabVolley: "Voleybol",
      tabGym: "GYMball",
      tabTennis: "Tenis",
      lastMatchLabel: "SON MAÇ",
      nextMatchLabel: "SIRADAKİ MÜSABAKA",
      fixtureShortBtn: "Fikstür",
      heroReadMore: "Devamı için",
      homeBranchBadge: "PRIME NOVA AKADEMİ & YARIŞMACI TAKIMLAR",
      homeBranchTitle: "Branşlarımız",
      homeBranchSub: "İlgili branş sayfasına, takım kadrolarına ve haftalık antrenman saatlerine doğrudan geçiş yapın",
      cardBasketSub: "U18 Erkek • U16 Gelişim • Akademi",
      cardVolleySub: "Kadın Voleybol • Yıldız • Midi",
      cardGymSub: "6-12 Yaş Denge & Koordinasyon",
      cardTennisSub: "Performans & Kort Akademi",
      goToBranchBtn: "Branş Sayfasına Git",
      homeNewsTitle: "Haberler & Duyurular",
      homeNewsSub: "Turnuva sonuçları, antrenman programı değişiklikleri ve kulüp haberleri",
      filterAll: "Tümü",
      filterTournament: "Turnuva Sonuçları",
      filterSchedule: "Antrenman Değişiklikleri",
      filterClubNews: "Kulüp Haberleri",
      seeAllNewsBtn: "Tüm Haber ve Duyuruları Gör",
      cmsEditNewsBtn: "Canlı Haber Ekle / Düzenle (CMS)",
      memberBadge: "PRIME NOVA AİLESİ",
      memberTitle: "Nova Ruhuyla, Armanın Yanında!",
      memberDesc: "Prime Nova Sporcu & Taraftar Kartı ile Final Okulları Spor Salonu’ndaki tüm maç heyecanına ortak olun, altyapı sporcularımızın gelişimine güç katın.",
      memberApplyBtn: "Üyelik Başvurusu",
      memberAthleteBtn: "Sporcu Ön Kayıt",
      cardMockup1Title: "SPORCU & VELİ KARTI",
      cardMockup1Sub: "2026 – 2027 Sezonu",
      cardMockup2Title: "PRIME NOVA VIP ARMA",
      cardMockup2Sub: "Basketbol • Voleybol • GYMball • Tenis",
      homeFixBadge: "SPORTSPRESS & SALON TAKVİMİ",
      homeFixTitle: "Fikstür & Puan Durumu",
      homeFixSub: "Oynanan maçların skorları, lig sıralaması ve yaklaşan müsabaka programı",
      upcomingTitlePrefix: "Yaklaşan Müsabakalar",
      thPos: "#",
      thTeam: "Takım",
      thPlayed: "O",
      thWon: "G",
      thLost: "M",
      thDiff: "AV",
      thPts: "P",
      goFullFixturesBtn: "Tam Fikstür, Skorlar & Aylık Salon Takvimine Git",
      sponsorBannerBadge: "ANA EĞİTİM & SALON SPONSORU",
      sponsorBannerTitleHtml: 'FİNAL <span class="text-nova-orange">OKULLARI</span> SPOR SALONU',
      sponsorBannerDescHtml: 'Tüm branşlarımızın antrenman ve turnuva faaliyetleri Final Okulları kampüs spor salonunda yürütülmektedir. İletişim: <strong>+90 533 121 66 82</strong>',
      openMapBtn: "📍 Haritada Konumu Aç",
      sponsorStripHtml: 'FİNAL OKULLARI — <span class="text-nova-orange font-bold">Prime Nova Spor Kulübü Resmi Eğitim &amp; Antrenman Salonu Sponsoru</span> — FİNAL OKULLARI',
      supportBadge: "SINIRLI ÜRETİM TARAFTAR PAKETİ",
      supportTitle: "NOVA ÖZEL DESTEK PAKETİ",
      supportDesc: "2026-2027 sezonu özel dokuma maç forması, metalik baykuş armalı anahtarlık ve taraftar atkısıyla kulübümüzün altyapı sporcularına destek olun.",
      fillFormBtn: "Formu Doldur",
      jerseyCaption: "2026-27 Resmi Forma Seti",
      flagBannerSub: "BASKETBOL • VOLEYBOL • GYMBALL • TENİS • #ZİRVEBİZİM",
      facTitle: "Tesisler & Antrenman Salonu",
      facSub: "Final Okulları Spor Salonu ve modern branş çalışma alanlarımız",
      galHomeBadge: "MODULA MEDYA & AFİŞ GALERİSİ",
      galHomeTitle: "Müsabaka & Antrenman Albümleri",
      galHomeSubHtml: '<code>galeri/</code> klasöründen otomatik çekilir; dilerseniz hemen dosya seçerek fotoğraf/video ekleyebilirsiniz',
      pullFromFileBtn: "Dosyadan Fotoğraf/Video Çek",
      fullGalleryBtn: "Tam Galeri Sayfası",
      manifestoQuote: "“Kalbimiz sahada, gözümüz zirvede! Bilimsel antrenman disiplini, fair-play ahlakı ve sarsılmaz takım ruhuyla geleceğin sporcularını yetiştiriyoruz.”",
      manifestoSub: "Prime Nova Spor Kulübü Kurumsal İlkeleri",
      volBadge: "SAHA & MEDYA ORGANİZASYONU",
      volTitle: "Bu Armaya Gönül Veren Büyük Ekibe Katıl!",
      volDesc: "Turnuva organizasyonu, maç günü istatistik masası ve sosyal medya çekim ekibimizde gönüllü olarak yer almak için başvur.",
      volBtn: "Gönüllü Ol",
      regCtaBadge: "WPFORMS SPORCU ADAYI BAŞVURU SİSTEMİ",
      regCtaTitle: "2026-2027 Sporcu Ön Kayıt Başvurusu",
      regCtaDesc: "Ad-soyad, doğum tarihi, yaş grubu, boy/kilo ve branş (Basketbol, Voleybol, GYMball, Tenis) bilgilerinizi doldurarak Final Okulları Spor Salonu’ndaki deneme antrenmanımıza hemen kaydolun.",
      goToRegBtn: "Ön Kayıt Formuna Git →",
      hallLocLabel: "Antrenman Salonu Konumu",
      openFullLocBtn: "Tam Konumu Aç",
      sponsorsSectionTitle: "Sponsorlarımız",

      // Branş Sayfaları Ortak Şablon
      branchPageSuffix: "Şubesi",
      branchPreRegBtnSuffix: "Branşına Ön Kayıt Ol",
      teamRostersBtn: "Takım Kadroları",
      trainingHoursBtn: "Antrenman Saatleri",
      techLeadLabel: "TEKNİK SORUMLU",
      allBranchPagesLabel: "Tüm Branş Sayfaları:",
      subTeamsBadge: "YAŞ GRUPLARI & YARIŞMACI EKİPLER",
      subTeamsSuffix: "Takımlarımız",
      hallShortLabel: "Salon: Final Okulları",
      applyNowLink: "Başvuru Yap →",
      spPlayerBadge: "SPORTSPRESS OYUNCU PROFİLLERİ",
      teamRosterTitle: "Takım Kadrosu",
      thAthlete: "Sporcu / Grup",
      thPosition: "Mevki / Kategori",
      thHeight: "Boy / Detay",
      thStats: "İstatistik / Durum",
      ecHoursBadge: "THE EVENTS CALENDAR SALON SAATLERİ",
      weeklyHoursTitle: "Haftalık Antrenman Saatleri",
      mapShortLink: "Harita →",
      branchFixtureBadge: "BRANŞ FİKSTÜR & SKOR TABLOSU",
      seeClubFixtureLink: "Tüm Kulüp Fikstürünü Gör →",
      recentMatchesTitle: "Son Oynanan Müsabakalar",
      detailPrefix: "Detay:",
      currentStandingsTitle: "Güncel Puan Durumu",
      thDiffLong: "Averaj / Detay",
      thPtsLong: "Puan",

      // Haberler Sayfası
      newsHeroBadge: "BASIN & KULÜP GÜNDEMİ",
      newsHeroTitle: "Haberler & Duyurular",
      newsHeroDesc: "Turnuva sonuçları, Final Okulları Spor Salonu antrenman programı değişiklikleri ve resmi kulüp haberleri.",
      newsAddCmsBtn: "Yeni Haber Ekle (CMS Admin)",
      hallAlertBadge: "SALON DUYURUSU",
      hallAlertDefault: "Cumartesi GYMball (09:00-10:15), Basketbol Akademi (10:00-12:00) ve Voleybol Altyapı (13:00-15:00) kış programı yürürlüktedir.",
      seeHallCalLink: "Salon Takvimini Gör →",
      newsSearchPlaceholder: "Haber veya branş ara...",
      noNewsFound: "Aramanızla eşleşen haber veya duyuru bulunamadı.",
      readNewsBtn: "Haberi Oku",
      preRegShortLink: "Ön Kayıt →",

      // Fikstür & Takvim Sayfası
      fixHeroBadge: "SPORTSPRESS & THE EVENTS CALENDAR",
      fixHeroTitle: "Fikstür, Skorlar & Puan Durumu",
      fixHeroDesc: "Oynanan maçların detaylı skor kartları, yaklaşan müsabakalar, lig sıralamaları ve Final Okulları Spor Salonu turnuva takvimi.",
      homeCourtLink: "📍 İç Saha: Final Okulları Spor Salonu →",
      playedScoresTitle: "Oynanan Maç Skorları",
      periodSetDetail: "Periyot / Set Detayı:",
      upcomingScheduleTitle: "Yaklaşan Müsabaka Takvimi",
      hourPrefix: "Saat",
      directionsLink: "Yol Tarifi →",
      standingsSuffix: "— Puan Durumu",
      thRankFull: "Sıra",
      thTeamFull: "Takım Adı",
      thPlayedFull: "Oynanan",
      thWonFull: "Galibiyet",
      thLostFull: "Mağlubiyet",
      ecModuleBadge: "THE EVENTS CALENDAR MODÜLÜ",
      ecTitle: "Antrenman & Turnuva Takvimi",
      ecSub: "Final Okulları Spor Salonu özel turnuva günleri, seçmeler ve resmi müsabaka takvimi",
      allEventsBtn: "Tüm Etkinlikler",
      joinInfoLink: "Katılım / Bilgi →",

      // Kurumsal Sayfası
      corpHeroBadge: "KURUMSAL YAPI & YÖNETİŞİM",
      corpHeroTitle: "Teknik Kadro & Kulüp Tüzüğü",
      corpHeroDesc: "Federasyon lisanslı uzman antrenör kadromuz, 7405 sayılı Spor Kulüpleri Kanunu uyumlu resmi tüzüğümüz, tesislerimiz ve sponsorluk yapımız.",
      corpNavCoaches: "Teknik Kadro / Antrenörler",
      corpNavCharter: "Kulüp Tüzüğü",
      corpNavHistory: "Tarihçe & Vizyon",
      corpNavHall: "Antrenman Salonu",
      corpNavSponsors: "Sponsorlarımız",
      coachesBadge: "AKADEMİK & SAHA LİDERLİĞİ",
      coachesTitle: "Teknik Kadro & Antrenörlerimiz",
      coachesSub: "Basketbol, Voleybol, GYMball ve Tenis şubelerimizde görev yapan uzman teknik ekibimiz",
      techBoardMember: "Prime Nova Teknik Kurul Üyesi",
      charterLawBadge: "7405 SAYILI SPOR KULÜPLERİ KANUNU UYUMLU",
      charterTitle: "Prime Nova Spor Kulübü Tüzüğü",
      printCharterBtn: "Tüzüğü Yazdır / PDF Kaydet",
      charterSearchPlaceholder: "Tüzük maddelerinde ara (örn. üyelik, genel kurul, branşlar, denetim)...",
      historyBadge: "KURULUŞ FELSEFESİ",
      historyTitle: "Kulüp Tarihi, Vizyon & İlkelerimiz",
      historyP1Html: "<strong>Prime Nova Spor Kulübü</strong>, çocuk ve gençlerin akademik eğitimleriyle spor disiplinini bir arada yürütebilmeleri amacıyla Basketbol, Voleybol, GYMball ve Tenis branşlarında bütünleşik bir spor akademisi ve yarışmacı kulüp modeli olarak kurulmuştur.",
      historyP2: "Lacivert rengimiz disiplini, bilgeliği ve kurumsal güveni; Turuncu rengimiz ise parke ve korttaki bitmeyen enerjimizi, cesaretimizi ve kazanma tutkumuzu simgeler.",
      crestMeaningTitle: "PRIME NOVA ARMA ANLAMI",
      crestMeaningSub: "Strateji • Çeviklik • Zirve Hedefi",
      crestMeaningDesc: "Armamızda yer alan kanatlarını açmış baykuş figürü; oyun zekasını, stratejik görüşü ve her şartta odaklanmayı temsil eder. Göğsündeki “N” amblemi ve iki yıldız, spor ahlakı ile şampiyonluk hedefinin ayrılmaz bütünlüğünü vurgular.",
      trainingCenterBadge: "ANTRENMAN MERKEZİMİZ",
      corpFacTitle: "Final Okulları Spor Salonu & Tesisler",
      corpSponsorBadge: "ANA SPONSOR & İLETİŞİM",
      corpSponsorTitle: "Final Okulları Eğitim & Salon Sponsorluğu",
      corpSponsorDescHtml: "Antrenman salonumuz Final Okulları kampüsünde yer almaktadır. Sponsorluk, kurumsal iş birlikleri ve kayıt görüşmeleri için <strong>+90 533 121 66 82</strong> numarasından doğrudan ulaşabilirsiniz.",
      hallLocBtn: "📍 Salon Konumu",

      // Galeri Sayfası
      galHeroBadge: "MODULA HİBRİT MEDYA & AFİŞ GALERİSİ",
      galHeroTitle: "Fotoğraf & Video Galerisi",
      galHeroDescHtml: "Müsabaka anları, Final Okulları Spor Salonu antrenmanları ve turnuva afişleri <code>galeri/</code> klasöründen otomatik çekilir; ayrıca aşağıdan doğrudan dosya veya klasör seçerek albümlere medya ekleyebilirsiniz.",
      galTipTitle: "💡 Klasörden Otomatik Çekme İpucu",
      galTipDescHtml: "Projedeki <code>galeri/</code> klasörüne fotoğraf/video atıp <code>galeri-yenile.bat</code> dosyasına çift tıklayabilir veya sayfadaki <strong>Klasörden Toplu Çek</strong> butonunu kullanabilirsiniz.",
      targetAlbumLabel: "Hedef Albüm",
      optAutoDetect: "Otomatik Algıla",
      optAlbumMatches: "Müsabakalar",
      optAlbumTrainings: "Antrenmanlar",
      optAlbumPosters: "Turnuva Afişleri",
      branchTagLabel: "Branş Etiketi",
      optBranchGeneral: "Kulüp / Genel",
      pullFileBtnLong: "Dosyadan Fotoğraf / Video Çek",
      pullFolderBtn: "Klasörden Toplu Çek",
      resetAddedBtn: "Eklenenleri Sıfırla",
      tabVideos: "🎬 Videolar",
      shownMediaPrefix: "Gösterilen Medya:",
      emptyGalleryHtml: "Bu kategoride henüz medya bulunmuyor. Üstteki <strong>Dosyadan Fotoğraf / Video Çek</strong> butonuyla hemen ekleyebilirsiniz.",
      videoRecordLabel: "▶ Video Kaydı • ",
      prevBtn: "← Önceki",
      nextBtn: "Sonraki →",

      // Ön Kayıt & İletişim Sayfası
      regHeroBadge: "WPFORMS SPORCU KAYIT & İLETİŞİM MERKEZİ",
      regHeroTitle: "Sporcu Ön Kayıt & İletişim",
      regHeroDesc: "Basketbol, Voleybol, GYMball ve Tenis branşlarımız için sporcu adayının yaş grubu, boy/kilo ve branş bilgilerini girerek başvurunuzu oluşturun.",
      step1Badge: "ADIM 1 • SPORCU ADAYI BİLGİLERİ",
      regFormTitle: "Ön Kayıt Başvuru Formu",
      lblAthleteName: "Sporcu Adı Soyadı *",
      phAthleteName: "Örn: Kerem Yılmaz",
      lblDob: "Doğum Tarihi *",
      lblBranchSelect: "Branş Seçimi *",
      lblAgeGroup: "Yaş Grubu *",
      ageOptMinik: "Minikler (6-8 Yaş)",
      ageOptU10: "U10 (9-10 Yaş)",
      ageOptU12: "U12 (11-12 Yaş)",
      ageOptU14: "U14 (13-14 Yaş)",
      ageOptU16: "U16 (15-16 Yaş)",
      ageOptU18: "U18 (17-18 Yaş)",
      ageOptAdult: "Yetişkin / A Takım",
      lblHeight: "Boy (cm) *",
      phHeight: "Örn: 168",
      lblWeight: "Kilo (kg) *",
      phWeight: "Örn: 56",
      lblParent: "Veli Adı Soyadı (18 Yaş Altı)",
      phParent: "Örn: Ahmet Yılmaz",
      lblPhone: "İletişim / WhatsApp Telefonu *",
      phPhone: "+90 5XX XXX XX XX",
      lblNotes: "Spor Geçmişi / Sağlık Notu",
      phNotes: "Daha önce oynadığı kulüp, tercih edilen günler veya özel sağlık bilgisi...",
      kvkkText: "6698 sayılı KVKK kapsamında ön kayıt ve deneme antrenmanı bilgilendirmesi için tarafımla iletişime geçilmesini onaylıyorum.",
      submitRegBtn: "Ön Kayıt Başvurusunu Oluştur",
      hallSponsorBadge: "ANTRENMAN SALONU & SPONSOR",
      hallCardTitle: "Final Okulları Spor Salonu",
      hallCardDesc: "Prime Nova Spor Kulübü’nün tüm branş antrenmanları, seviye tespit çalışmaları ve veli görüşmeleri Final Okulları kampüs spor salonunda yapılmaktadır.",
      phoneLineLabel: "Kulüp Kayıt & İletişim Hattı",
      mapLineLabel: "Final Okulları Konumu",
      mapLineCta: "Google Haritalar’da Yol Tarifi Al →",
      copyPhoneBtn: "Numarayı Kopyala",
      writeWaBtn: "WhatsApp’tan Yaz",
      campusTitle: "Final Okulları Kampüsü",
      campusSub: "Doğrudan pin bağlantısı için sağdaki butonu kullanın",
      pinLocBtn: "Pin Konumu",
      receiptCreatedBadge: "✓ ÖN KAYIT BAŞVURUNUZ OLUŞTURULDU",
      receiptCodePrefix: "Başvuru Kodu:",
      printDocBtn: "Belgeyi Yazdır",
      recLblName: "Sporcu Adı",
      recLblBranch: "Branş",
      recLblAge: "Yaş Grubu",
      recLblDob: "Doğum Tarihi",
      recLblHw: "Boy / Kilo",
      recLblContact: "İletişim",
      sendWaClubBtn: "📲 Başvuruyu WhatsApp’tan Kulübe İlet (+90 533 121 66 82)"
    },

    en: {
      // Shared Header & Footer
      openRegBadge: "REGISTRATION OPEN",
      topTickerText: "Prime Nova Sports Club 2026–2027 Basketball, Volleyball, GYMball & Tennis Athlete Pre-Registrations Are Open! • Training Hall: Final Schools • Contact: +90 533 121 66 82",
      topTickerCta: "Click here to apply →",
      clubFullSub: "Prime Nova Sports Club",
      navHome: "Home",
      navNews: "News",
      navBranches: "Branches",
      navFixtures: "Fixtures & Standings",
      navGallery: "Gallery",
      navClub: "Corporate",
      navRegister: "Pre-Register / Contact",
      ddBasketName: "Basketball",
      ddBasketSub: "U18 Men • U16 • Youth Academy",
      ddVolleyName: "Volleyball",
      ddVolleySub: "Women's Senior • U16 • Youth",
      ddGymName: "GYMball",
      ddGymSub: "Ages 6–12 Balance & Coordination",
      ddTennisName: "Tennis",
      ddTennisSub: "Performance & Court Academy",
      ddCoaches: "Coaching Staff & Trainers",
      ddCharter: "Club Charter & Bylaws",
      ddHistory: "Club History & Vision",
      ddHall: "Training Hall (Final Schools)",
      ddSponsors: "Our Sponsors",
      ddAnthem: "Club Anthem & Lyrics",
      anthemBtnPlay: "Anthem",
      anthemBtnPause: "Pause",
      anthemBtnTitle: "Play Official Prime Nova Club Anthem",
      mobFixtures: "Fixtures, Standings & Calendar",
      mobNews: "News & Announcements",
      mobGallery: "Media Gallery",
      mobClub: "Corporate (Coaches & Charter)",
      mobRegister: "Athlete Pre-Registration & Contact",
      bottomTickerText: "PRIME NOVA SPORTS CLUB • 2026–2027 Basketball, Volleyball, GYMball & Tennis Registrations Open! • Training Venue: Final Schools Sports Hall • Tel: +90 533 121 66 82",
      footerBranchesList: "BASKETBALL • VOLLEYBALL • GYMBALL • TENNIS",
      footerSlogan: "#WEOWNTHEPEAK",
      footerMainSponsorLabel: "Main Sponsor & Training Hall",
      footerHallName: "Final Schools Sports Hall",
      footerPhonePrefix: "Contact:",
      footerMapLink: "Open in Google Maps →",
      footerCol1Title: "Branches & Teams",
      footerLinkBasket: "Basketball (U18 Men & Academy)",
      footerLinkVolley: "Volleyball (Women's A & Youth)",
      footerLinkGym: "GYMball (Ages 6–12 Development)",
      footerLinkTennis: "Tennis (Performance & Academy)",
      footerLinkFixtures: "Fixtures, Scores & Standings",
      footerCol2Title: "Corporate",
      footerLinkCharter: "Club Charter (Law No. 7405)",
      footerLinkCalendar: "Training & Tournament Calendar",
      footerLinkCms: "⚙️ News Admin Panel (CMS)",
      footerLinkWpArch: "Theme & Sports Module Architecture",
      footerCol3Title: "Media, Fans & Registration",
      footerLinkGallery: "Photo & Video Gallery",
      footerLinkRegForm: "Athlete Pre-Registration Form",
      footerLinkMap: "Final Schools Sports Hall Map",
      footerLinkSupport: "Nova Supporter Pack",
      footerLinkMember: "Fan & Club Membership",
      footerLinkVol: "Join the Volunteer Team",
      footerLinkAnthem: "Official Club Anthem & Lyrics",
      footerCopyright: "All rights reserved.",
      footerWaBtn: "WhatsApp Contact",
      footerLocBtn: "Location",
      floatPlayerTitle: "Champion Nova • Official Anthem",
      floatLyricsTip: "Anthem Lyrics",
      toastLangChanged: "Language switched to English.",

      // Homepage (index.html)
      homeScoreLabel: "MATCH SCORE CARDS",
      tabBasket: "Basketball",
      tabVolley: "Volleyball",
      tabGym: "GYMball",
      tabTennis: "Tennis",
      lastMatchLabel: "LATEST RESULT",
      nextMatchLabel: "UPCOMING MATCH",
      fixtureShortBtn: "Fixtures",
      heroReadMore: "Read More",
      homeBranchBadge: "PRIME NOVA ACADEMY & COMPETITIVE TEAMS",
      homeBranchTitle: "Our Branches",
      homeBranchSub: "Jump directly to dedicated branch pages, team rosters, and weekly training schedules",
      cardBasketSub: "U18 Men • U16 Dev • Youth Academy",
      cardVolleySub: "Women's Senior • U16 • Youth",
      cardGymSub: "Ages 6–12 Balance & Coordination",
      cardTennisSub: "Performance & Court Academy",
      goToBranchBtn: "Explore Branch",
      homeNewsTitle: "News & Announcements",
      homeNewsSub: "Tournament results, training schedule updates, and official club news",
      filterAll: "All",
      filterTournament: "Tournament Results",
      filterSchedule: "Schedule Updates",
      filterClubNews: "Club News",
      seeAllNewsBtn: "View All News & Announcements",
      cmsEditNewsBtn: "Manage Live News (CMS)",
      memberBadge: "PRIME NOVA FAMILY",
      memberTitle: "Stand by the Crest with Nova Spirit!",
      memberDesc: "Share the matchday excitement at Final Schools Sports Hall and empower our youth athletes with the Prime Nova Athlete & Supporter Pass.",
      memberApplyBtn: "Apply for Membership",
      memberAthleteBtn: "Athlete Pre-Registration",
      cardMockup1Title: "ATHLETE & PARENT PASS",
      cardMockup1Sub: "2026 – 2027 Season",
      cardMockup2Title: "PRIME NOVA VIP CREST",
      cardMockup2Sub: "Basketball • Volleyball • GYMball • Tennis",
      homeFixBadge: "SPORTSPRESS & HALL SCHEDULE",
      homeFixTitle: "Fixtures & League Standings",
      homeFixSub: "Recent match scores, current league tables, and upcoming fixture schedule",
      upcomingTitlePrefix: "Upcoming Matches",
      thPos: "#",
      thTeam: "Team",
      thPlayed: "P",
      thWon: "W",
      thLost: "L",
      thDiff: "DIFF",
      thPts: "PTS",
      goFullFixturesBtn: "View Full Fixtures, Scores & Monthly Hall Calendar",
      sponsorBannerBadge: "OFFICIAL EDUCATION & VENUE SPONSOR",
      sponsorBannerTitleHtml: 'FINAL <span class="text-nova-orange">SCHOOLS</span> SPORTS HALL',
      sponsorBannerDescHtml: 'All branch trainings and tournament events take place at the Final Schools campus sports hall. Contact: <strong>+90 533 121 66 82</strong>',
      openMapBtn: "📍 View Venue on Map",
      sponsorStripHtml: 'FINAL SCHOOLS — <span class="text-nova-orange font-bold">Official Education &amp; Training Venue Sponsor of Prime Nova Sports Club</span> — FINAL SCHOOLS',
      supportBadge: "LIMITED EDITION SUPPORTER COLLECTION",
      supportTitle: "NOVA SPECIAL SUPPORTER PACK",
      supportDesc: "Support our youth academy athletes with the 2026–2027 official woven match jersey, metallic owl crest keychain, and club scarf.",
      fillFormBtn: "Request Pack",
      jerseyCaption: "2026–27 Official Kit Collection",
      flagBannerSub: "BASKETBALL • VOLLEYBALL • GYMBALL • TENNIS • #WEOWNTHEPEAK",
      facTitle: "Facilities & Training Hall",
      facSub: "Final Schools Sports Hall and our modern multi-sport training courts",
      galHomeBadge: "MODULA MEDIA & POSTER GALLERY",
      galHomeTitle: "Match & Training Albums",
      galHomeSubHtml: 'Automatically loaded from the <code>galeri/</code> folder — or select photos/videos from your device anytime',
      pullFromFileBtn: "Add Photo / Video from File",
      fullGalleryBtn: "Full Media Gallery",
      manifestoQuote: "“Our heart is on the court, our eyes are on the peak! Through scientific training discipline, fair play, and unbreakable team spirit, we raise tomorrow’s champions.”",
      manifestoSub: "Prime Nova Sports Club Core Principles",
      volBadge: "COURT & MEDIA OPERATIONS",
      volTitle: "Join the Team Behind the Crest!",
      volDesc: "Apply to join our volunteer crew for tournament organization, matchday stats desk, and social media photography.",
      volBtn: "Become a Volunteer",
      regCtaBadge: "WPFORMS ATHLETE APPLICATION PORTAL",
      regCtaTitle: "2026–2027 Athlete Pre-Registration",
      regCtaDesc: "Submit your age group, height/weight, and preferred sport (Basketball, Volleyball, GYMball, Tennis) to book your trial session at Final Schools Sports Hall.",
      goToRegBtn: "Go to Pre-Registration Form →",
      hallLocLabel: "Training Venue Location",
      openFullLocBtn: "Open Map",
      sponsorsSectionTitle: "Our Sponsors",

      // Branch Pages Shared Template
      branchPageSuffix: "Department",
      branchPreRegBtnSuffix: "Pre-Registration",
      teamRostersBtn: "Team Rosters",
      trainingHoursBtn: "Training Schedule",
      techLeadLabel: "COACHING STAFF",
      allBranchPagesLabel: "All Sports Branches:",
      subTeamsBadge: "AGE GROUPS & COMPETITIVE SQUADS",
      subTeamsSuffix: "Teams & Squads",
      hallShortLabel: "Venue: Final Schools",
      applyNowLink: "Apply Now →",
      spPlayerBadge: "SPORTSPRESS PLAYER PROFILES",
      teamRosterTitle: "Team Roster",
      thAthlete: "Athlete / Group",
      thPosition: "Position / Category",
      thHeight: "Height / Spec",
      thStats: "Stats / Status",
      ecHoursBadge: "THE EVENTS CALENDAR VENUE SCHEDULE",
      weeklyHoursTitle: "Weekly Training Schedule",
      mapShortLink: "Map →",
      branchFixtureBadge: "BRANCH FIXTURES & STANDINGS",
      seeClubFixtureLink: "View Full Club Fixtures →",
      recentMatchesTitle: "Recent Match Results",
      detailPrefix: "Breakdown:",
      currentStandingsTitle: "Current League Standings",
      thDiffLong: "Point / Set Diff",
      thPtsLong: "Points",

      // News Page
      newsHeroBadge: "PRESS & CLUB UPDATES",
      newsHeroTitle: "News & Announcements",
      newsHeroDesc: "Tournament results, Final Schools Sports Hall training schedule updates, and official club news.",
      newsAddCmsBtn: "Add News (CMS Admin)",
      hallAlertBadge: "VENUE NOTICE",
      hallAlertDefault: "Winter Saturday hours are active: GYMball (09:00–10:15), Basketball Academy (10:00–12:00), and Youth Volleyball (13:00–15:00).",
      seeHallCalLink: "View Hall Calendar →",
      newsSearchPlaceholder: "Search news or sport...",
      noNewsFound: "No news or announcements matched your search.",
      readNewsBtn: "Read Article",
      preRegShortLink: "Pre-Register →",

      // Fixtures & Calendar Page
      fixHeroBadge: "SPORTSPRESS & THE EVENTS CALENDAR",
      fixHeroTitle: "Fixtures, Scores & Standings",
      fixHeroDesc: "Detailed match score cards, upcoming fixtures, league standings, and the Final Schools Sports Hall tournament calendar.",
      homeCourtLink: "📍 Home Venue: Final Schools Sports Hall →",
      playedScoresTitle: "Played Match Scores",
      periodSetDetail: "Quarter / Set Breakdown:",
      upcomingScheduleTitle: "Upcoming Fixture Schedule",
      hourPrefix: "Time",
      directionsLink: "Directions →",
      standingsSuffix: "— Standings",
      thRankFull: "Rank",
      thTeamFull: "Team Name",
      thPlayedFull: "Played",
      thWonFull: "Won",
      thLostFull: "Lost",
      ecModuleBadge: "THE EVENTS CALENDAR MODULE",
      ecTitle: "Training & Tournament Calendar",
      ecSub: "Special tournament days, athlete tryouts, and official match schedule at Final Schools Sports Hall",
      allEventsBtn: "All Events",
      joinInfoLink: "Register / Info →",

      // Corporate Page
      corpHeroBadge: "CORPORATE GOVERNANCE & LEADERSHIP",
      corpHeroTitle: "Coaching Staff & Club Charter",
      corpHeroDesc: "Our federation-licensed coaching staff, official club charter compliant with Sports Clubs Law No. 7405, facilities, and sponsorship structure.",
      corpNavCoaches: "Coaching Staff",
      corpNavCharter: "Club Charter",
      corpNavHistory: "History & Vision",
      corpNavHall: "Training Hall",
      corpNavSponsors: "Our Sponsors",
      coachesBadge: "ACADEMIC & ON-COURT LEADERSHIP",
      coachesTitle: "Coaching Staff & Trainers",
      coachesSub: "Our certified technical team across Basketball, Volleyball, GYMball, and Tennis",
      techBoardMember: "Prime Nova Technical Board Member",
      charterLawBadge: "COMPLIANT WITH SPORTS CLUBS LAW NO. 7405",
      charterTitle: "Prime Nova Sports Club Charter",
      printCharterBtn: "Print / Save Charter as PDF",
      charterSearchPlaceholder: "Search charter articles (e.g. membership, general assembly, branches, audit)...",
      historyBadge: "FOUNDING PHILOSOPHY",
      historyTitle: "Club History, Vision & Core Values",
      historyP1Html: "<strong>Prime Nova Sports Club</strong> was founded as an integrated sports academy and competitive club across Basketball, Volleyball, GYMball, and Tennis — empowering young athletes to excel simultaneously in academics and competitive sport.",
      historyP2: "Our Deep Navy represents discipline, wisdom, and institutional trust; our Vibrant Orange embodies relentless court energy, courage, and passion to win.",
      crestMeaningTitle: "MEANING OF THE PRIME NOVA CREST",
      crestMeaningSub: "Strategy • Agility • Peak Ambition",
      crestMeaningDesc: "The spread-winged owl on our crest symbolizes court intelligence, strategic vision, and unwavering focus. The central “N” emblem flanked by two stars reflects the unity of sportsmanship and championship ambition.",
      trainingCenterBadge: "OUR TRAINING CENTER",
      corpFacTitle: "Final Schools Sports Hall & Facilities",
      corpSponsorBadge: "MAIN SPONSOR & CONTACT",
      corpSponsorTitle: "Final Schools Education & Venue Partnership",
      corpSponsorDescHtml: "Our training hall is located on the Final Schools campus. For sponsorships, institutional partnerships, and registration inquiries, call us directly at <strong>+90 533 121 66 82</strong>.",
      hallLocBtn: "📍 Venue Location",

      // Gallery Page
      galHeroBadge: "MODULA HYBRID MEDIA & POSTER GALLERY",
      galHeroTitle: "Photo & Video Gallery",
      galHeroDescHtml: "Match highlights, Final Schools Sports Hall training sessions, and tournament posters load automatically from <code>galeri/</code> — or add files/folders directly below.",
      galTipTitle: "💡 Automatic Folder Sync Tip",
      galTipDescHtml: "Drop new photos or videos into the <code>galeri/</code> folder and run <code>galeri-yenile.bat</code>, or use the <strong>Import Folder</strong> button below.",
      targetAlbumLabel: "Target Album",
      optAutoDetect: "Auto-Detect",
      optAlbumMatches: "Matches",
      optAlbumTrainings: "Trainings",
      optAlbumPosters: "Tournament Posters",
      branchTagLabel: "Branch Tag",
      optBranchGeneral: "Club / General",
      pullFileBtnLong: "Add Photo / Video from File",
      pullFolderBtn: "Import Entire Folder",
      resetAddedBtn: "Reset Browser Uploads",
      tabVideos: "🎬 Videos",
      shownMediaPrefix: "Showing Media:",
      emptyGalleryHtml: "No media items in this category yet. Click <strong>Add Photo / Video from File</strong> above to upload.",
      videoRecordLabel: "▶ Video Clip • ",
      prevBtn: "← Previous",
      nextBtn: "Next →",

      // Pre-Registration & Contact Page
      regHeroBadge: "WPFORMS ATHLETE REGISTRATION & CONTACT",
      regHeroTitle: "Athlete Pre-Registration & Contact",
      regHeroDesc: "Complete the athlete's age group, height/weight, and sport selection for Basketball, Volleyball, GYMball, or Tennis to submit your pre-registration.",
      step1Badge: "STEP 1 • PROSPECTIVE ATHLETE DETAILS",
      regFormTitle: "Athlete Pre-Registration Form",
      lblAthleteName: "Athlete Full Name *",
      phAthleteName: "e.g. Kerem Yilmaz",
      lblDob: "Date of Birth *",
      lblBranchSelect: "Select Sport Branch *",
      lblAgeGroup: "Age Group *",
      ageOptMinik: "Juniors (Ages 6–8)",
      ageOptU10: "U10 (Ages 9–10)",
      ageOptU12: "U12 (Ages 11–12)",
      ageOptU14: "U14 (Ages 13–14)",
      ageOptU16: "U16 (Ages 15–16)",
      ageOptU18: "U18 (Ages 17–18)",
      ageOptAdult: "Senior / Adult Squad",
      lblHeight: "Height (cm) *",
      phHeight: "e.g. 168",
      lblWeight: "Weight (kg) *",
      phWeight: "e.g. 56",
      lblParent: "Parent / Guardian Full Name (Under 18)",
      phParent: "e.g. Ahmet Yilmaz",
      lblPhone: "Contact / WhatsApp Phone *",
      phPhone: "+90 5XX XXX XX XX",
      lblNotes: "Sports Background / Medical Notes",
      phNotes: "Previous club experience, preferred training days, or any medical notes...",
      kvkkText: "I consent to being contacted regarding pre-registration and trial training sessions in accordance with personal data protection regulations (KVKK).",
      submitRegBtn: "Submit Pre-Registration",
      hallSponsorBadge: "TRAINING VENUE & SPONSOR",
      hallCardTitle: "Final Schools Sports Hall",
      hallCardDesc: "All Prime Nova Sports Club branch trainings, skill assessments, and parent consultations take place at the Final Schools campus sports hall.",
      phoneLineLabel: "Registration & Contact Line",
      mapLineLabel: "Final Schools Venue Pin",
      mapLineCta: "Get Directions in Google Maps →",
      copyPhoneBtn: "Copy Number",
      writeWaBtn: "Message on WhatsApp",
      campusTitle: "Final Schools Campus",
      campusSub: "Use the button on the right to open the exact map pin",
      pinLocBtn: "Map Pin",
      receiptCreatedBadge: "✓ PRE-REGISTRATION APPLICATION CREATED",
      receiptCodePrefix: "Application ID:",
      printDocBtn: "Print Slip",
      recLblName: "Athlete Name",
      recLblBranch: "Branch",
      recLblAge: "Age Group",
      recLblDob: "Date of Birth",
      recLblHw: "Height / Weight",
      recLblContact: "Phone",
      sendWaClubBtn: "📲 Send Application via WhatsApp (+90 533 121 66 82)"
    }
  };

  // İngilizce Kulüp Verisi (Native Sports English)
  const EN_DATA = {
    heroSlides: [
      {
        id: "h1",
        badge: "U18 MEN'S BASKETBALL • LEAGUE LEADERS",
        title: "March to the Top on the Hardwood: Prime Nova Wins 84–69!",
        summary: "Our U18 Men's Basketball squad secured a commanding home victory at Final Schools Sports Hall to stay atop Group A.",
        img: "galeri/musabaka-u18-erkek-basketbol.jpg",
        ctaText: "Basketball Department",
        ctaHref: "basketbol.html",
        secondaryText: "Fixtures & Scores",
        secondaryHref: "fikstur.html"
      },
      {
        id: "h2",
        badge: "WOMEN'S VOLLEYBALL • UNBEATEN STREAK",
        title: "Nova Storm at the Net: 8 Wins out of 8!",
        summary: "Our Senior Women's and U16 Girls Volleyball squads continue their flawless run at the top of the regional league.",
        img: "galeri/kadin-voleybol-turnuva.jpg",
        fallbackImg: "galeri/musabaka-kadin-voleybol.jpg",
        ctaText: "Volleyball Department",
        ctaHref: "voleybol.html",
        secondaryText: "View Roster",
        secondaryHref: "voleybol.html#kadro"
      },
      {
        id: "h3",
        badge: "2026–2027 SPORTS SCHOOLS & ACADEMY",
        title: "Basketball, Volleyball, GYMball & Tennis Pre-Registrations Open!",
        summary: "Apply today for age-group trial sessions led by our federation-certified coaching staff at Final Schools Sports Hall.",
        img: "galeri/antrenman-gymball-gelisim.jpg",
        fallbackImg: "galeri/afis-2026-27-forma-destek-paketi.jpg",
        ctaText: "Pre-Register Now",
        ctaHref: "on-kayit.html",
        secondaryText: "Venue Map",
        secondaryHref: "on-kayit.html#harita"
      },
      {
        id: "h4",
        badge: "TENNIS PERFORMANCE & ACADEMY",
        title: "Through to the Winter Cup Regional Quarterfinals!",
        summary: "Strong court progression across our Red, Orange & Green Ball youth academy and tournament performance players.",
        img: "galeri/tenis-akademi-kort.jpg",
        fallbackImg: "galeri/tenis-akademi-kort.jpg",
        ctaText: "Tennis Department",
        ctaHref: "tenis.html",
        secondaryText: "Court Schedule",
        secondaryHref: "tenis.html#program"
      }
    ],

    branches: {
      basketbol: {
        key: "basketbol",
        name: "Basketball",
        formValue: "Basketbol",
        spKey: "Basketbol",
        pageUrl: "basketbol.html",
        cardTheme: "orange",
        badge: "TBF YOUTH & COMPETITIVE ACADEMY",
        shortTeams: "U18 Men • U16 Dev • U14 & U12 Academy",
        heroImg: "galeri/musabaka-u18-erkek-basketbol.jpg",
        fallbackImg: "galeri/musabaka-u18-erkek-basketbol.jpg",
        tagline: "Up-Tempo Offense, Relentless Defense, High-Character Athletes",
        description: "Operating on the full-size hardwood court at Final Schools Sports Hall, Prime Nova Basketball runs a periodized development pathway from our competitive U18 Men's team down to U10–U12 fundamentals.",
        headCoach: "Head Coach Murat Demir (TBF Senior License • Youth Coordinator)",
        assistantCoach: "Asst. Coach Emre Yilmaz (Strength, Conditioning & Shooting Mechanics)",
        subTeams: [
          { id: "u18-erkek", name: "U18 Men's Basketball Team", ageRange: "Born 2009 – 2010", league: "U18 Men's Regional League (Group A Leaders)", summary: "Our flagship youth squad representing the club in regional championships with 4 weekly court, shooting, and conditioning sessions." },
          { id: "u16-erkek", name: "U16 Men's Development Squad", ageRange: "Born 2011 – 2012", league: "U16 Men's Development League", summary: "Focused on individual fundamentals, pick-and-roll reads, and full-court defensive transition." },
          { id: "u14-akademi", name: "U14 & U12 Basketball Academy", ageRange: "Born 2013 – 2016", league: "Youth Festival & Skill Groups", summary: "Builds ball-handling, passing angles, footwork, and basketball IQ through game-based learning drills." }
        ],
        roster: [
          { no: "4", name: "Kerem Arslan", pos: "Point Guard (PG)", team: "U18 Men's Basketball", height: "184 cm", birth: "2009", stats: "14.8 PPG • 7.2 APG", role: "Team Captain" },
          { no: "7", name: "Ege Celik", pos: "Shooting Guard (SG)", team: "U18 Men's Basketball", height: "188 cm", birth: "2009", stats: "18.4 PPG • 41% 3PT", role: "Starter" },
          { no: "10", name: "Arda Kaya", pos: "Small Forward (SF)", team: "U18 Men's Basketball", height: "192 cm", birth: "2009", stats: "13.1 PPG • 6.4 RPG", role: "Starter" },
          { no: "14", name: "Mert Ozkan", pos: "Power Forward (PF)", team: "U18 Men's Basketball", height: "197 cm", birth: "2009", stats: "11.6 PPG • 9.1 RPG", role: "Starter" },
          { no: "23", name: "Burak Sahin", pos: "Center (C)", team: "U18 Men's Basketball", height: "202 cm", birth: "2009", stats: "12.9 PPG • 10.8 RPG • 2.1 BPG", role: "Starter" },
          { no: "5", name: "Caner Yildiz", pos: "Point Guard (PG)", team: "U18 Men's Basketball", height: "181 cm", birth: "2010", stats: "7.5 PPG • 4.6 APG", role: "Rotation" },
          { no: "11", name: "Kaan Aydin", pos: "Shooting Guard (SG)", team: "U18 Men's Basketball", height: "186 cm", birth: "2010", stats: "8.2 PPG • 2.9 RPG", role: "Rotation" },
          { no: "21", name: "Doruk Polat", pos: "Power Forward (PF)", team: "U16 Development", height: "191 cm", birth: "2011", stats: "15.2 PPG • 8.5 RPG", role: "U16 Captain" },
          { no: "8", name: "Tuna Koc", pos: "Guard (G)", team: "U16 Development", height: "178 cm", birth: "2011", stats: "13.4 PPG • 5.8 APG", role: "Active Squad" },
          { no: "33", name: "Yigit Aksoy", pos: "Forward (F)", team: "U14 Academy", height: "173 cm", birth: "2013", stats: "Skill Progression", role: "Academy" }
        ],
        schedule: [
          { day: "Tuesday", time: "18:00 – 19:30", group: "U18 Men's Basketball", focus: "Tactical Offense & Half-Court Defense", venue: "Final Schools Sports Hall" },
          { day: "Wednesday", time: "17:00 – 18:30", group: "U16 Men's Development", focus: "Fundamentals & Shooting Stations", venue: "Final Schools Sports Hall" },
          { day: "Thursday", time: "18:00 – 19:30", group: "U18 Men's Basketball", focus: "Transition Play & Match Prep", venue: "Final Schools Sports Hall" },
          { day: "Friday", time: "19:00 – 20:15", group: "U16 Men's Development", focus: "5-on-5 Scrimmage & Conditioning", venue: "Final Schools Sports Hall" },
          { day: "Saturday", time: "10:00 – 12:00", group: "U12 & U14 Basketball Academy", focus: "Ball Handling, Passing & Game IQ", venue: "Final Schools Sports Hall" },
          { day: "Sunday", time: "11:00 – 13:00", group: "All Competitive Squads", focus: "Shooting Lab / Official League Matchday", venue: "Final Schools Sports Hall" }
        ]
      },

      voleybol: {
        key: "voleybol",
        name: "Volleyball",
        formValue: "Voleybol",
        spKey: "Voleybol",
        pageUrl: "voleybol.html",
        cardTheme: "navy",
        badge: "TVF WOMEN'S & YOUTH VOLLEYBALL",
        shortTeams: "Women's Senior • U16 Girls • Midi & Mini",
        heroImg: "galeri/kadin-voleybol-turnuva.jpg",
        fallbackImg: "galeri/musabaka-kadin-voleybol.jpg",
        tagline: "High Block, Crisp Reception, Unbreakable Team Chemistry",
        description: "Led by our unbeaten Senior Women's squad alongside U16, U14, and Mini Girls teams, Prime Nova Volleyball specializes in modern serve-receive systems, vertical jump progression, and synchronized block-defense.",
        headCoach: "Head Coach Selin Karaca (TVF Level 3 Senior Coach)",
        assistantCoach: "Asst. Coach Busra Tekin (Youth Development & Athletic Performance)",
        subTeams: [
          { id: "kadin-a", name: "Women's Senior Team (A Squad)", ageRange: "Senior & Junior Women", league: "Regional Women's Volleyball League (8–0 Unbeaten)", summary: "Undefeated through 8 league matches while dropping just 3 sets all season, competing for promotion." },
          { id: "yildiz-kiz", name: "U16 Girls Volleyball", ageRange: "Born 2011 – 2012", league: "Provincial U16 Championship", summary: "Competitive youth squad mastering spike approach mechanics, block timing, and full 5–1 rotation." },
          { id: "midi-mini", name: "U14, Midi & Mini Volleyball", ageRange: "Born 2013 – 2018", league: "TVF Youth Festival Series", summary: "Foundational volleyball school teaching overhead pass, forearm reception, serve coordination, and love for the game." }
        ],
        roster: [
          { no: "1", name: "Zeynep Yilmaz", pos: "Setter", team: "Women's Senior A", height: "179 cm", birth: "2005", stats: "54% Assist Efficiency • 14 Aces", role: "Team Captain" },
          { no: "5", name: "Elif Demirci", pos: "Outside Hitter", team: "Women's Senior A", height: "184 cm", birth: "2006", stats: "16.2 Pts/Match • 61% Reception", role: "Starting 6" },
          { no: "9", name: "Defne Korkmaz", pos: "Middle Blocker", team: "Women's Senior A", height: "188 cm", birth: "2006", stats: "3.4 Blocks/Match • 58% Attack", role: "Starting 6" },
          { no: "12", name: "Melis Cetin", pos: "Opposite Spiker", team: "Women's Senior A", height: "186 cm", birth: "2005", stats: "19.5 Pts/Match • Top Scorer", role: "Starting 6" },
          { no: "18", name: "Irem Dogan", pos: "Libero", team: "Women's Senior A", height: "169 cm", birth: "2007", stats: "74% Positive Reception", role: "Libero" },
          { no: "7", name: "Ceren Aktas", pos: "Outside Hitter", team: "Women's Senior A", height: "181 cm", birth: "2007", stats: "11.4 Pts/Match • 11 Aces", role: "Starting 6" },
          { no: "15", name: "Azra Gunes", pos: "Middle Blocker", team: "Women's Senior A", height: "185 cm", birth: "2008", stats: "2.8 Blocks/Match", role: "Starting 6" },
          { no: "3", name: "Nehir Yavuz", pos: "Setter", team: "U16 Girls", height: "174 cm", birth: "2011", stats: "U16 Captain", role: "Youth Squad" },
          { no: "14", name: "Ecrin Sen", pos: "Outside Hitter", team: "U16 Girls", height: "178 cm", birth: "2011", stats: "14.1 Pts/Match", role: "Youth Squad" }
        ],
        schedule: [
          { day: "Monday", time: "18:30 – 20:00", group: "Women's Senior Team", focus: "Serve-Receive & Attack Combinations", venue: "Final Schools Sports Hall" },
          { day: "Wednesday", time: "18:30 – 20:00", group: "Women's Senior Team", focus: "Block-Defense & Match Tactics", venue: "Final Schools Sports Hall" },
          { day: "Friday", time: "17:30 – 19:00", group: "U16 & U14 Girls Volleyball", focus: "5–1 System Transition & Spike Mechanics", venue: "Final Schools Sports Hall" },
          { day: "Saturday", time: "13:00 – 15:00", group: "Midi & Mini Volleyball Academy", focus: "Reception, Setting & Court Coordination", venue: "Final Schools Sports Hall" },
          { day: "Sunday", time: "14:00 – 15:30", group: "U16 & Senior Squad", focus: "Official Matchday / Technical Session", venue: "Final Schools Sports Hall" }
        ]
      },

      gymball: {
        key: "gymball",
        name: "GYMball",
        formValue: "GYMball",
        spKey: "GYMball",
        pageUrl: "gymball.html",
        cardTheme: "orange",
        badge: "FUNDAMENTAL MOVEMENT & COORDINATION",
        shortTeams: "Juniors (6–8) • Dev (9–10) • Coordination (11–12)",
        heroImg: "galeri/antrenman-gymball-gelisim.jpg",
        fallbackImg: "galeri/afis-2026-27-forma-destek-paketi.jpg",
        tagline: "Balance, Flexibility, Agility & Multi-Sport Athletic Foundation",
        description: "Designed for ages 6–12, Prime Nova GYMball develops core stability, proprioception (body awareness), rhythm, flexibility, and reaction speed through engaging stability-ball obstacle courses.",
        headCoach: "Coordinator Nazli Erdem (Child Sports Science & Gymnastics Specialist)",
        assistantCoach: "Instructor Burcu Kilic (Motor Skill & Balance Courses)",
        subTeams: [
          { id: "gymball-minik", name: "GYMball Juniors (Ages 6–8)", ageRange: "Ages 6 – 8", league: "Motor Skill & Play Course", summary: "Builds healthy posture, flexibility, and spatial awareness using stability balls, rhythm hoops, and guided games." },
          { id: "gymball-gelisim", name: "GYMball Balance & Agility (Ages 9–10)", ageRange: "Ages 9 – 10", league: "Regional Festival 1st Place", summary: "Dual-ball synchronization, dynamic balance, hand-eye coordination, and team relay circuits." },
          { id: "gymball-ileri", name: "GYMball Advanced Coordination (Ages 11–12)", ageRange: "Ages 11 – 12", league: "Pre-Competitive Athletic Prep", summary: "Core strength, safe jump-landing mechanics, and injury-prevention stability protocols preparing athletes for competitive sports." }
        ],
        roster: [
          { no: "G-01", name: "Juniors Group A (16 Athletes)", pos: "Balance & Rhythm", team: "Ages 6–8", height: "45 cm GYMball", birth: "2018–2020", stats: "4 Spots Available", role: "Open" },
          { no: "G-02", name: "Juniors Group B (15 Athletes)", pos: "Flexibility & Agility", team: "Ages 6–8", height: "45 cm GYMball", birth: "2018–2020", stats: "5 Spots Available", role: "Open" },
          { no: "G-03", name: "Development Circuit Squad (14 Athletes)", pos: "Dynamic Coordination", team: "Ages 9–10", height: "55 cm GYMball", birth: "2016–2017", stats: "Festival Score: 96.4", role: "1st Place" },
          { no: "G-04", name: "Advanced Coordination (14 Athletes)", pos: "Core & Reaction Speed", team: "Ages 11–12", height: "65 cm GYMball", birth: "2014–2015", stats: "Performance Group", role: "Active" }
        ],
        schedule: [
          { day: "Tuesday", time: "16:30 – 17:45", group: "GYMball Juniors (Ages 6–8)", focus: "Posture, Core Balance & Flexibility Circuit", venue: "Final Schools Sports Hall" },
          { day: "Thursday", time: "16:30 – 17:45", group: "GYMball Development (Ages 9–10)", focus: "Rhythm, Dual-Ball Coordination & Agility", venue: "Final Schools Sports Hall" },
          { day: "Saturday", time: "09:00 – 10:15", group: "All GYMball Groups (A/B/C)", focus: "Weekend Full Coordination & Obstacle Stage", venue: "Final Schools Sports Hall" },
          { day: "Sunday", time: "09:45 – 11:00", group: "Advanced Coordination (Ages 11–12)", focus: "Core Strength & Athletic Balance Lab", venue: "Final Schools Sports Hall" }
        ]
      },

      tenis: {
        key: "tenis",
        name: "Tennis",
        formValue: "Tenis",
        spKey: "Tenis",
        pageUrl: "tenis.html",
        cardTheme: "navy",
        badge: "TTF ACADEMY & TOURNAMENT PERFORMANCE",
        shortTeams: "Performance (14–18) • Green Ball (11–14) • Red/Orange Ball",
        heroImg: "galeri/tenis-akademi-kort.jpg",
        fallbackImg: "galeri/tenis-akademi-kort.jpg",
        tagline: "Clean Stroke Mechanics, Tactical Patience, Championship Mindset",
        description: "Following ITF Play+Stay Red, Orange, and Green Ball progression alongside competitive U14–U18 squad coaching, Prime Nova Tennis prepares young players for regional and national TTF tournaments.",
        headCoach: "Head Coach Onur Soylu (TTF Level 3 Performance Coach)",
        assistantCoach: "Court Coach Deniz Acar (ITF Play+Stay Junior Tennis Specialist)",
        subTeams: [
          { id: "tenis-performans", name: "Performance & Tournament Squad (Ages 14–18)", ageRange: "Born 2008 – 2012", league: "Regional Winter Cup & TTF Junior Tour", summary: "Focused on point construction, first-serve power, return depth, footwork speed, and match toughness." },
          { id: "yesil-top", name: "Green Ball Academy (Ages 11–14)", ageRange: "Born 2012 – 2015", league: "Academy Ladder & Provincial Cups", summary: "Full-court transition group building topspin groundstroke depth and net play." },
          { id: "kirmizi-turuncu", name: "Red & Orange Ball Juniors (Ages 7–10)", ageRange: "Born 2016 – 2019", league: "Junior Court Festival", summary: "Low-compression balls and scaled court dimensions to build proper grip mechanics and rally confidence." }
        ],
        roster: [
          { no: "T-1", name: "Bora Yalcin", pos: "Boys' Singles #1", team: "Performance (U18)", height: "183 cm", birth: "2009", stats: "Season: 14W – 2L • 68% 1st Serve", role: "Squad Captain" },
          { no: "T-2", name: "Lara Ozturk", pos: "Girls' Singles #1", team: "Performance (U16)", height: "173 cm", birth: "2010", stats: "Season: 12W – 3L • Winter Cup QF", role: "Tournament Squad" },
          { no: "T-3", name: "Kuzey Ergin", pos: "Singles & Doubles", team: "Performance (U16)", height: "179 cm", birth: "2010", stats: "Season: 10W – 4L", role: "Tournament Squad" },
          { no: "T-4", name: "Duru Simsek", pos: "Green Ball #1", team: "Green Ball (U14)", height: "162 cm", birth: "2013", stats: "Provincial U14 Semifinalist", role: "Academy Perf." },
          { no: "T-5", name: "Cinar Kurt", pos: "Green Ball #2", team: "Green Ball (U12)", height: "154 cm", birth: "2014", stats: "Academy Ladder #1", role: "Academy" },
          { no: "T-6", name: "Red & Orange Ball Academy", pos: "Foundation & Rally", team: "Ages 7–10 (22 Athletes)", height: "Mini & Mid Court", birth: "2016–2019", stats: "Winter Intake Open", role: "Open" }
        ],
        schedule: [
          { day: "Monday", time: "17:00 – 18:30", group: "Green Ball Academy (Ages 11–14)", focus: "Forehand/Backhand Depth & Consistency", venue: "Final Schools Tennis Courts" },
          { day: "Wednesday", time: "17:00 – 18:30", group: "Performance & Tournament Squad", focus: "Serve, Return & Tactical Point Play", venue: "Final Schools Tennis Courts" },
          { day: "Friday", time: "16:30 – 18:00", group: "Performance & Green Ball Joint", focus: "Split-Step Footwork & Net Volleys", venue: "Final Schools Tennis Courts" },
          { day: "Saturday", time: "15:00 – 16:30", group: "Red & Orange Ball (Ages 7–10)", focus: "Racket Control & Mini-Court Matches", venue: "Final Schools Tennis Courts" },
          { day: "Sunday", time: "10:00 – 12:00", group: "All Squads Ladder Matches", focus: "Scored Set Play & Tournament Prep", venue: "Final Schools Tennis Courts" }
        ]
      }
    },

    sportsPress: {
      Basketbol: {
        leagueName: "U18 Men's Regional Basketball League — Group A",
        playedMatches: [
          { date: "Nov 29, 2026", home: "Prime Nova SC", away: "Selcuklu Basket", score: "84 - 69", periods: "22-16, 21-18, 20-19, 21-16", venue: "Final Schools Sports Hall", status: "WIN", isWin: true },
          { date: "Nov 22, 2026", home: "Baskent Academy", away: "Prime Nova SC", score: "64 - 78", periods: "15-20, 18-19, 14-21, 17-18", venue: "Ataturk Sports Arena", status: "WIN", isWin: true },
          { date: "Nov 15, 2026", home: "Prime Nova SC", away: "Meram Youth", score: "79 - 66", periods: "19-17, 23-14, 18-18, 19-17", venue: "Final Schools Sports Hall", status: "WIN", isWin: true }
        ],
        upcomingMatches: [
          { date: "Sun, Dec 6, 2026", time: "18:30", home: "Prime Nova SC", away: "Anadolu Eagles", venue: "Final Schools Sports Hall", tag: "Top-Spot Clash • R10" },
          { date: "Sun, Dec 13, 2026", time: "17:00", home: "Karatay Stars", away: "Prime Nova SC", venue: "Karatay Arena", tag: "Round 11" },
          { date: "Sun, Dec 20, 2026", time: "19:00", home: "Prime Nova SC", away: "Ege Academy SC", venue: "Final Schools Sports Hall", tag: "Winter Cup Showcase" }
        ],
        standings: [
          { pos: 1, team: "Prime Nova SC", o: 9, g: 8, m: 1, av: "+118 (712–594)", p: 17, highlight: true },
          { pos: 2, team: "Anadolu Eagles", o: 9, g: 7, m: 2, av: "+74 (680–606)", p: 16 },
          { pos: 3, team: "Selcuklu Basket", o: 9, g: 6, m: 3, av: "+42 (655–613)", p: 15 },
          { pos: 4, team: "Meram Youth", o: 9, g: 5, m: 4, av: "+11 (620–609)", p: 14 },
          { pos: 5, team: "Baskent Academy", o: 9, g: 3, m: 6, av: "-39 (589–628)", p: 12 },
          { pos: 6, team: "Karatay Stars", o: 9, g: 1, m: 8, av: "-114 (530–644)", p: 10 }
        ]
      },
      Voleybol: {
        leagueName: "Women's Regional Volleyball League — Group 1",
        playedMatches: [
          { date: "Nov 28, 2026", home: "Prime Nova SC", away: "Konya Volleyball", score: "3 - 0", periods: "25-17, 25-19, 25-15", venue: "Final Schools Sports Hall", status: "WIN", isWin: true },
          { date: "Nov 21, 2026", home: "Ege Stars", away: "Prime Nova SC", score: "1 - 3", periods: "21-25, 25-23, 16-25, 18-25", venue: "Central Sports Hall", status: "WIN", isWin: true },
          { date: "Nov 14, 2026", home: "Prime Nova SC", away: "Central Anatolia SC", score: "3 - 0", periods: "25-14, 25-18, 25-20", venue: "Final Schools Sports Hall", status: "WIN", isWin: true }
        ],
        upcomingMatches: [
          { date: "Sat, Dec 5, 2026", time: "16:00", home: "Prime Nova SC", away: "Akdeniz Academy", venue: "Final Schools Sports Hall", tag: "Summit Clash • R9" },
          { date: "Sat, Dec 12, 2026", time: "15:30", home: "Toros Volleyball", away: "Prime Nova SC", venue: "Selcuklu Hall", tag: "Round 10" },
          { date: "Sat, Dec 19, 2026", time: "17:00", home: "Prime Nova SC", away: "Invitational All-Stars", venue: "Final Schools Sports Hall", tag: "Year-End Cup" }
        ],
        standings: [
          { pos: 1, team: "Prime Nova SC", o: 8, g: 8, m: 0, av: "24 – 3 Sets", p: 23, highlight: true },
          { pos: 2, team: "Akdeniz Academy", o: 8, g: 6, m: 2, av: "20 – 9 Sets", p: 18 },
          { pos: 3, team: "Konya Volleyball", o: 8, g: 5, m: 3, av: "17 – 12 Sets", p: 15 },
          { pos: 4, team: "Central Anatolia SC", o: 8, g: 3, m: 5, av: "12 – 17 Sets", p: 9 },
          { pos: 5, team: "Ege Stars", o: 8, g: 2, m: 6, av: "8 – 20 Sets", p: 6 },
          { pos: 6, team: "Toros Volleyball", o: 8, g: 0, m: 8, av: "3 – 24 Sets", p: 1 }
        ]
      },
      GYMball: {
        leagueName: "GYMball Regional Balance & Coordination Series",
        playedMatches: [
          { date: "Nov 25, 2026", home: "Prime Nova GYMball", away: "Regional Stage (8 Clubs)", score: "96.4 Pts", periods: "Balance: 32.4 • Rhythm: 31.8 • Agility: 32.2", venue: "Final Schools Sports Hall", status: "1ST PLACE", isWin: true },
          { date: "Nov 8, 2026", home: "Prime Nova Juniors", away: "Autumn Movement Fest", score: "Full Clear", periods: "Gold Progression Certificate", venue: "Final Schools Sports Hall", status: "COMPLETED", isWin: true }
        ],
        upcomingMatches: [
          { date: "Sat, Dec 12, 2026", time: "10:30", home: "Prime Nova GYMball", away: "Winter Coordination & Balance Festival", venue: "Final Schools Sports Hall", tag: "Hall Festival" },
          { date: "Sat, Dec 26, 2026", time: "11:00", home: "Prime Nova GYMball", away: "Parent-Child Open Circuit Day", venue: "Final Schools Sports Hall", tag: "Special Event" }
        ],
        standings: [
          { pos: 1, team: "Prime Nova GYMball", o: 4, g: 4, m: 0, av: "96.4 Avg. Score", p: 12, highlight: true },
          { pos: 2, team: "Young Steps Gymnastics", o: 4, g: 3, m: 1, av: "91.8 Avg. Score", p: 9 },
          { pos: 3, team: "Anadolu Movement Acad.", o: 4, g: 2, m: 2, av: "88.5 Avg. Score", p: 6 },
          { pos: 4, team: "Peak Kids Sports", o: 4, g: 1, m: 3, av: "84.0 Avg. Score", p: 3 }
        ]
      },
      Tenis: {
        leagueName: "TTF Winter Cup & Regional Team Tennis Series",
        playedMatches: [
          { date: "Nov 27, 2026", home: "Prime Nova Tennis", away: "Meram Court SC", score: "2 - 0", periods: "Singles: 6-3, 6-4 • Doubles: 6-2, 6-4", venue: "Final Schools Tennis Courts", status: "WIN", isWin: true },
          { date: "Nov 18, 2026", home: "Selcuklu Tennis", away: "Prime Nova Tennis", score: "1 - 2", periods: "Singles: 4-6, 6-2 • Doubles: 5-7, 4-6", venue: "Central Hard Courts", status: "WIN", isWin: true }
        ],
        upcomingMatches: [
          { date: "Tue, Dec 8, 2026", time: "15:00", home: "Prime Nova Tennis", away: "Regional Winter Cup Quarterfinal", venue: "Final Schools Tennis Courts", tag: "Quarterfinal" },
          { date: "Tue, Dec 15, 2026", time: "14:30", home: "Prime Nova Academy", away: "Green Ball Winter Ranking Tournament", venue: "Final Schools Tennis Courts", tag: "Academy Cup" }
        ],
        standings: [
          { pos: 1, team: "Prime Nova Tennis", o: 6, g: 5, m: 1, av: "+14 Set Diff", p: 15, highlight: true },
          { pos: 2, team: "Meram Court SC", o: 6, g: 4, m: 2, av: "+8 Set Diff", p: 12 },
          { pos: 3, team: "Selcuklu Tennis", o: 6, g: 3, m: 3, av: "+1 Set Diff", p: 9 },
          { pos: 4, team: "Campus Racket SC", o: 6, g: 0, m: 6, av: "-23 Set Diff", p: 0 }
        ]
      }
    },

    eventsCalendar: [
      { id: "ev1", day: "05", month: "DEC", fullDate: "Saturday, Dec 5, 2026", time: "16:00 – 18:00", title: "Women's Volleyball Top Clash: Prime Nova SC vs Akdeniz Academy", branch: "Voleybol", branchLabel: "Volleyball", type: "Official Match", venue: "Final Schools Sports Hall" },
      { id: "ev2", day: "06", month: "DEC", fullDate: "Sunday, Dec 6, 2026", time: "18:30 – 20:15", title: "U18 Men's Basketball Leadership Match: Prime Nova SC vs Anadolu Eagles", branch: "Basketbol", branchLabel: "Basketball", type: "Official Match", venue: "Final Schools Sports Hall" },
      { id: "ev3", day: "08", month: "DEC", fullDate: "Tuesday, Dec 8, 2026", time: "15:00 – 17:30", title: "Regional Winter Cup Tennis Quarterfinal Ties", branch: "Tenis", branchLabel: "Tennis", type: "Tournament Day", venue: "Final Schools Tennis Courts" },
      { id: "ev4", day: "12", month: "DEC", fullDate: "Saturday, Dec 12, 2026", time: "10:30 – 12:30", title: "Prime Nova Winter Coordination & GYMball Balance Festival", branch: "GYMball", branchLabel: "GYMball", type: "Special Festival", venue: "Final Schools Sports Hall" },
      { id: "ev5", day: "13", month: "DEC", fullDate: "Sunday, Dec 13, 2026", time: "11:00 – 14:00", title: "Prospective Athletes Free Skill Assessment & Physical Trial Day", branch: "Tüm Branşlar", branchLabel: "All Branches", type: "Tryouts & Intake", venue: "Final Schools Sports Hall" },
      { id: "ev6", day: "19", month: "DEC", fullDate: "Saturday, Dec 19, 2026", time: "17:00 – 19:30", title: "Year-End Women's Volleyball Invitational Cup", branch: "Voleybol", branchLabel: "Volleyball", type: "Tournament Day", venue: "Final Schools Sports Hall" },
      { id: "ev7", day: "20", month: "DEC", fullDate: "Sunday, Dec 20, 2026", time: "19:00 – 21:00", title: "U18 & U16 Basketball Winter Cup Finals", branch: "Basketbol", branchLabel: "Basketball", type: "Tournament Day", venue: "Final Schools Sports Hall" },
      { id: "ev8", day: "26", month: "DEC", fullDate: "Saturday, Dec 26, 2026", time: "11:00 – 13:00", title: "Parent-Participation GYMball & Mini Tennis Showcase", branch: "GYMball", branchLabel: "GYMball", type: "Hall Showcase", venue: "Final Schools Sports Hall" }
    ],

    newsById: {
      n1: {
        title: "U18 Men's Basketball Stays on Top with Commanding 84–69 Win!",
        summary: "Relentless full-court defensive pressure fueled a 15-point home victory in Round 9 at Final Schools Sports Hall.",
        content: "Prime Nova U18 Men's Basketball defeated Selcuklu Basket 84–69 in Round 9 to improve to 8–1 atop Group A.\n\nEge Celik led all scorers with 21 points, Burak Sahin posted a 16-point, 12-rebound double-double, and captain Kerem Arslan dished out 9 assists. Our next game tips off Sunday, December 6 at 18:30 at Final Schools Sports Hall.",
        date: "December 1, 2026",
        author: "Prime Nova Press Office"
      },
      n2: {
        title: "NOTICE: December Indoor Training Schedule Update",
        summary: "Updated Saturday session times at Final Schools Sports Hall for GYMball and Youth Volleyball due to the winter tournament calendar.",
        content: "Dear parents and athletes: Due to December fixture scheduling at Final Schools Sports Hall, Saturday sessions now run 09:00–10:15 for GYMball, 10:00–12:00 for Basketball Academy, and 13:00–15:00 for Midi/Mini Volleyball.\n\nFor inquiries, reach our registration desk at +90 533 121 66 82.",
        date: "November 30, 2026",
        author: "Technical Coordination"
      },
      n3: {
        title: "Women's Volleyball Extends Unbeaten Run to 8–0 with 3–0 Sweep!",
        summary: "Pinpoint serving runs and an impenetrable block kept our Senior Women's squad flawless atop the standings.",
        content: "Our Senior Women's Volleyball team swept their Round 8 visitors 25–17, 25–19, and 25–15 at Final Schools Sports Hall.\n\nOpposite spiker Melis Cetin led the match with 19 points. Thank you to all supporters who packed the stands!",
        date: "November 28, 2026",
        author: "Prime Nova Press Office"
      },
      n4: {
        title: "Official Education & Training Venue Partnership with Final Schools",
        summary: "All branch training sessions and physical development assessments continue at Final Schools Sports Hall.",
        content: "Through our flagship partnership with Final Schools, all Prime Nova Basketball, Volleyball, GYMball, and Tennis athletes train in safe, modern campus sports facilities.",
        date: "November 26, 2026",
        author: "Board of Directors"
      },
      n5: {
        title: "Tennis Performance Squad Advances to Winter Cup Quarterfinals!",
        summary: "Clean 2–0 victories across singles and doubles propelled our players into the final eight.",
        content: "Competing at Final Schools Tennis Courts, Bora Yalcin and Lara Ozturk won their singles rubbers in straight sets to send Prime Nova Tennis into the regional quarterfinals.",
        date: "November 24, 2026",
        author: "Tennis Department"
      },
      n6: {
        title: "2026–2027 Winter Skill Assessments & Trial Sessions Open",
        summary: "Prospective athletes ages 6–18 can now book complimentary trial trainings via our Pre-Registration Form.",
        content: "Young athletes can submit their age group, height/weight, and preferred sport on our Pre-Registration page to join upcoming trial sessions at Final Schools Sports Hall.",
        date: "November 20, 2026",
        author: "Youth Intake Office"
      }
    },

    coaches: [
      { name: "Murat Demir", role: "Head Basketball Coach & Youth Academy Coordinator", branch: "Basketball", license: "TBF Senior License • 14 Years Coaching Experience", bio: "Leads U18 Men's Basketball and youth age groups with a focus on fundamentals, transition offense, and individual skill progression." },
      { name: "Selin Karaca", role: "Head of Volleyball Department", branch: "Volleyball", license: "TVF Level 3 Senior Coach • Former Pro Player", bio: "Architect of our Senior Women's and U16 Girls modern serve-receive and synchronized block-defense systems." },
      { name: "Nazli Erdem", role: "GYMball & Child Movement Coordinator", branch: "GYMball", license: "B.Sc. Sports Sciences • Pediatric Motor Development", bio: "Designs proprioceptive balance, posture alignment, flexibility, and multi-skill obstacle courses for ages 6–12." },
      { name: "Onur Soylu", role: "Head Tennis Coach & Tournament Director", branch: "Tennis", license: "TTF Level 3 & ITF Play+Stay Certified", bio: "Directs court progression from Red/Orange/Green Ball beginners to national junior tournament competitors." },
      { name: "Emre Yilmaz", role: "Athletic Performance & Conditioning Coach", branch: "All Branches", license: "Certified Strength & Conditioning Specialist", bio: "Oversees growth tracking (height/weight), vertical jump testing, agility metrics, and injury-prevention strength programs." },
      { name: "Busra Tekin", role: "Volleyball & GYMball Youth Coach", branch: "Volleyball / GYMball", license: "TVF Level 2 Certified Coach", bio: "Coaches Mini/Midi volleyball school groups and weekend GYMball coordination sessions." }
    ],

    charterArticles: [
      { no: "Article 1", title: "Club Name, Headquarters & Official Colors", text: "The official name of the club is 'Prime Nova Sports Club'. Its official colors are Deep Navy (#0D2240) and Vibrant Orange (#F26522), represented by the spread-winged owl and twin-star Nova crest. Its primary training center is Final Schools Sports Hall." },
      { no: "Article 2", title: "Founding Purpose & Core Principles", text: "Established in accordance with Sports Clubs and Sports Federations Law No. 7405 to foster physical, mental, and ethical excellence among youth and adults, raising licensed athletes committed to fair play and Atatürk's sporting ideals." },
      { no: "Article 3", title: "Active Sports Branches & Departments", text: "The club operates youth academies, sports schools, and competitive league squads across Basketball, Volleyball, GYMball (Fundamental Movement & Coordination), and Tennis, participating in official federation competitions." },
      { no: "Article 4", title: "Membership Eligibility, Rights & Duties", text: "Individuals possessing full legal capacity who uphold the club's charter and meet the requirements of Law No. 7405 may become members upon Board approval. Every active member holds one vote in the General Assembly." },
      { no: "Article 5", title: "Governing Bodies of the Club", text: "The mandatory governing organs are the General Assembly, the Board of Directors, and the Audit Board, supported by the Technical Board, Disciplinary Committee, and Youth Development Council." },
      { no: "Article 6", title: "General Assembly Meetings", text: "Ordinary General Assembly meetings convene biennially to review and ratify Board and Audit reports, approve budgets, vote on charter amendments, and elect club officers transparently." },
      { no: "Article 7", title: "Athlete Health, Safeguarding & Academic Balance", text: "Periodic physical measurements (height, weight, mobility) of all youth athletes are recorded systematically; safe training environments, transparent parent communication, and school-friendly schedules are mandatory." },
      { no: "Article 8", title: "Financial Provisions & Internal Audit", text: "Club revenues comprise membership dues, sports school fees, sponsorships (including the Final Schools venue partnership), donations, and tournament events. All accounts are maintained in statutory ledgers and audited regularly." }
    ],

    facilities: [
      { name: "Final Schools Sports Hall", badge: "Main Training & Match Arena", img: "galeri/musabaka-u18-erkek-basketbol.jpg", fallbackImg: "galeri/musabaka-u18-erkek-basketbol.jpg", desc: "Modern hardwood indoor campus arena hosting all Prime Nova Basketball, Volleyball, and GYMball trainings and home league games." },
      { name: "Final Schools Tennis Courts", badge: "Academy & Tournament Courts", img: "galeri/tenis-akademi-kort.jpg", fallbackImg: "galeri/tenis-akademi-kort.jpg", desc: "Floodlit hard courts equipped for both ITF Play+Stay scaled junior zones and full-court competitive tournament matches." },
      { name: "GYMball Coordination & Balance Zone", badge: "Ages 6–12 Motor Skills", img: "galeri/antrenman-gymball-gelisim.jpg", fallbackImg: "galeri/musabaka-kadin-voleybol.jpg", desc: "Dedicated youth movement zone outfitted with stability balls, agility ladders, balance pods, and padded safety mats." },
      { name: "Prime Nova Registration & Parent Office", badge: "+90 533 121 66 82", img: "galeri/afis-2026-27-forma-destek-paketi.jpg", fallbackImg: "galeri/afis-2026-27-forma-destek-paketi.jpg", desc: "On-campus desk at Final Schools for athlete pre-registrations, official kit sizing, and parent consultations." }
    ],

    sponsors: [
      { name: "FINAL SCHOOLS", role: "Official Education & Training Hall Sponsor", primary: true, url: "https://maps.app.goo.gl/t3p4Ksqc9mzers7J6" },
      { name: "PRIME HEALTH", role: "Athlete Health & Physiotherapy Partner", primary: false, url: "kurumsal.html#sponsorlar" },
      { name: "NOVA ACADEMY", role: "Youth Athlete Development Program", primary: false, url: "on-kayit.html" },
      { name: "AEROX SPORT", role: "Technical Apparel & Teamwear Partner", primary: false, url: "galeri.html" },
      { name: "ZIRVE ENERGY", role: "Tournament & Youth Supporter", primary: false, url: "fikstur.html" }
    ],

    galleryTitles: {
      "galeri/afis-2026-27-forma-destek-paketi.jpg": { title: "2026–2027 Official Match Kit & Supporter Collection", album: "Tournament Posters", branch: "Club", date: "Nov 25, 2026" },
      "galeri/antrenman-gymball-gelisim.jpg": { title: "GYMball Department — Balance & Core Coordination Session at Final Schools", album: "Trainings", branch: "GYMball", date: "Nov 30, 2026" },
      "galeri/kadin-voleybol-turnuva.jpg": { title: "Women's Volleyball — Regional League 3–0 Sweep Spike Action", album: "Matches", branch: "Volleyball", date: "Nov 28, 2026" },
      "galeri/musabaka-kadin-voleybol.jpg": { title: "Volleyball Indoor Tournament — Double Block & Court Defense", album: "Matches", branch: "Volleyball", date: "Nov 22, 2026" },
      "galeri/musabaka-u18-erkek-basketbol.jpg": { title: "U18 Men's Basketball — Paint Battle in Top-of-the-Table Clash", album: "Matches", branch: "Basketball", date: "Nov 29, 2026" },
      "galeri/tenis-akademi-kort.jpg": { title: "Tennis Academy & Performance — Winter Cup Hard-Court Prep", album: "Trainings", branch: "Tennis", date: "Nov 27, 2026" }
    },

    anthemLyrics: `[Original Turkish Club Anthem]
Karanlıktan doğduk biz, ateşle yoğrulduk
Her adımda inançla yeniden kuruldu bu yol
Kalbimiz sahada, gözümüz zirvede
NOVA! NOVA! Zirve bizim!

[English Translation — Champion Nova]
Born from the dark, forged in competitive fire,
With faith at every step we built this road higher.
No longer a dream — today it comes true,
Nova is rising, can you hear the roar too?

Our heart is on the court, our eyes on the peak,
Surrender is unknown to the spirit we keep.
This city stands with us, this crest leads the way —
NOVA! NOVA! We own the peak today!`
  };

  const CATEGORY_EN_MAP = {
    "Turnuva Sonuçları": "Tournament Results",
    "Antrenman Programı": "Training Schedule",
    "Kulüp Haberleri": "Club News"
  };

  const BRANCH_EN_MAP = {
    "Basketbol": "Basketball",
    "Voleybol": "Volleyball",
    "GYMball": "GYMball",
    "Tenis": "Tennis",
    "Kulüp": "Club",
    "Tüm Branşlar": "All Branches"
  };

  const ALBUM_EN_MAP = {
    "Müsabakalar": "Matches",
    "Antrenmanlar": "Trainings",
    "Turnuva Afişleri": "Tournament Posters"
  };

  function getLang() {
    try {
      const saved = localStorage.getItem("nova_lang");
      return saved === "en" ? "en" : "tr";
    } catch (_) {
      return "tr";
    }
  }

  function t(key) {
    const lang = getLang();
    const dict = UI_STRINGS[lang] || UI_STRINGS.tr;
    return dict[key] !== undefined ? dict[key] : (UI_STRINGS.tr[key] || key);
  }

  function translateCategoryLabel(trCat) {
    return getLang() === "en" ? (CATEGORY_EN_MAP[trCat] || trCat) : trCat;
  }

  function translateBranchLabel(trBranch) {
    return getLang() === "en" ? (BRANCH_EN_MAP[trBranch] || trBranch) : trBranch;
  }

  function translateAlbumLabel(trAlbum) {
    return getLang() === "en" ? (ALBUM_EN_MAP[trAlbum] || trAlbum) : trAlbum;
  }

  function localizeNewsItem(item) {
    if (getLang() !== "en") return item;

    let enDate = item.date;
    if (item.isoDate) {
      const parts = item.isoDate.split("-");
      if (parts.length === 3) {
        const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        if (!isNaN(d.getTime())) {
          enDate = d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
        }
      }
    }

    // 1. Öncelik: Admin paneli tarafından otomatik üretilmiş (veya düzenlenmiş) gömülü İngilizce alanlar
    if (item.titleEn && item.titleEn.trim()) {
      return {
        ...item,
        title: item.titleEn,
        summary: item.summaryEn || item.summary,
        content: item.contentEn || item.content,
        author: item.authorEn || item.author,
        date: enDate,
        categoryLabel: translateCategoryLabel(item.category),
        branchLabel: translateBranchLabel(item.branch || "Kulüp")
      };
    }

    // 2. Öncelik: Başlangıç haberleri sözlüğü
    const known = EN_DATA.newsById[item.id];
    const origSeed = window.NOVA_DATA && window.NOVA_DATA._seedTrTitles
      ? window.NOVA_DATA._seedTrTitles[item.id]
      : null;
    if (known && (!origSeed || origSeed === item.title)) {
      return {
        ...item,
        title: known.title,
        summary: known.summary,
        content: known.content,
        date: known.date,
        author: known.author,
        categoryLabel: translateCategoryLabel(item.category),
        branchLabel: translateBranchLabel(item.branch || "Kulüp")
      };
    }

    return {
      ...item,
      date: enDate,
      categoryLabel: translateCategoryLabel(item.category),
      branchLabel: translateBranchLabel(item.branch || "Kulüp")
    };
  }

  function localizeGalleryItem(g) {
    if (getLang() !== "en") {
      return { ...g, albumLabel: g.album, branchLabel: g.branch || "Kulüp" };
    }
    const preset = EN_DATA.galleryTitles[g.file];
    if (preset && !g.isUserAdded) {
      return {
        ...g,
        title: preset.title,
        date: preset.date,
        albumLabel: preset.album,
        branchLabel: preset.branch
      };
    }
    return {
      ...g,
      albumLabel: translateAlbumLabel(g.album),
      branchLabel: translateBranchLabel(g.branch || "Kulüp")
    };
  }

  function getLocalizedData() {
    const base = window.NOVA_DATA;
    if (getLang() !== "en") return base;
    return {
      ...base,
      heroSlides: EN_DATA.heroSlides,
      branches: EN_DATA.branches,
      sportsPress: EN_DATA.sportsPress,
      eventsCalendar: EN_DATA.eventsCalendar,
      coaches: EN_DATA.coaches,
      charterArticles: EN_DATA.charterArticles,
      facilities: EN_DATA.facilities,
      sponsors: EN_DATA.sponsors,
      anthemLyrics: EN_DATA.anthemLyrics
    };
  }

  function applyDomTranslations() {
    const lang = getLang();
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (key) el.setAttribute("title", t(key));
    });
  }

  // Başlangıç Türkçe başlık izlerini kaydet (CMS düzenleme kontrolü için)
  if (window.NOVA_DATA && Array.isArray(window.NOVA_DATA.news)) {
    window.NOVA_DATA._seedTrTitles = {};
    window.NOVA_DATA.news.forEach((n) => { window.NOVA_DATA._seedTrTitles[n.id] = n.title; });
  }

  window.NOVA_I18N = {
    getLang,
    t,
    getLocalizedData,
    localizeNewsItem,
    localizeGalleryItem,
    translateCategoryLabel,
    translateBranchLabel,
    translateAlbumLabel,
    applyDomTranslations
  };
})();
