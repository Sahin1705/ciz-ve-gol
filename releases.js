// Official Release & Build Changelog Feed for Çiz ve Gol (Draw & Goal)
// Keep the newest build at index 0 and increment CVG_CURRENT_BUILD on every release.
window.CVG_CURRENT_VERSION = 'v1.1.0';
window.CVG_CURRENT_BUILD = 61;

window.CVG_RELEASES = [
  {
    build: 61,
    version: 'v1.1.0',
    dateTr: '27 Aralık 2026',
    dateEn: 'Dec 27, 2026',
    isLatest: true,
    badgeColor: 'green',
    tagTr: 'ÇİFT OYUN DÜNYASI (YATAY & DİKEY)',
    tagEn: 'DUAL GAME MODES (16:9 & 9:16)',
    titleTr: 'Açılış Yatay/Dikey Mod Seçimi, Tam Dikey Arayüz, Dikey Sonsuz Lig & 500 Dikey Şut Kulesi',
    titleEn: 'Dual Landscape/Vertical Game Modes, Full Vertical UI, Tower League & 500 Tower Striker Levels',
    itemsTr: [
      'İlk açılışta Yatay Oyun Modu (16:9) veya Dikey Oyun Modu (9:16) seçim ekranı ve Ana Menü üst barına tek dokunuşla geçiş sağlayan "Mod Değiştir" eklentisi eklendi.',
      'Dikey Mod seçildiğinde Ana Menü (3D top sektiren karakter dahil), Mağaza, Özellikler, Görevler, Kariyer, Turnuva, Editör, Arena ve Ayarlar pencerelerinin tamamı %100 dikey arayüze geçecek şekilde yenilendi.',
      'Mod izolasyonu devreye alındı: Yatay modda yalnızca yatay bölümler (Sonsuz Lig, 1.000 Klasik, 1.000 Şut), Dikey modda ise yalnızca dikey bölümler gösterilir.',
      'Dikey moda özel yeni "Dikey Sonsuz Lig" (ayrı aşama kaydı ve her 5 maçta Boss +50 Altın) ile 3D şutçu balkonlu "500 Dikey Şut Kulesi" modu eklendi.'
    ],
    itemsEn: [
      'Added first-launch Landscape (16:9) vs Vertical (9:16) Game Mode selection plus a 1-tap Mode Switcher addon button on the Main Menu and Settings.',
      'Full 9:16 vertical UI adaptation across the Main Menu (including the live 3D juggling footballer), Shop, Addons, Missions, Career, Weekly Cup, Level Editor, and Community Arena.',
      'Strict mode isolation: Landscape Mode showcases 16×9 modes (Endless League, 1,000 Classic, 1,000 Striker), while Vertical Mode showcases 9×16 modes.',
      'Introduced Vertical Endless Tower League (independent stage progression & Boss every 5 stages) and 500 Vertical Striker Tower levels with 3D sky-balcony shooting.'
    ]
  },
  {
    build: 60,
    version: 'v1.1.0',
    dateTr: '27 Aralık 2026',
    dateEn: 'Dec 27, 2026',
    isLatest: false,
    badgeColor: 'green',
    tagTr: 'DİKEY (9:16) HD TEMALAR',
    tagEn: 'VERTICAL 9:16 HD THEMES',
    titleTr: 'Dikey Kule Modu İçin Doğal 9:16 HD Stadyum & Tema Varyasyonları ve Tam Ekran Uyum',
    titleEn: 'Native 9:16 Vertical HD Stadium & Theme Variations + Edge-to-Edge Tower Fit',
    itemsTr: [
      '10 HD Stadyum ve 50 Açık Dünya Temasının tamamı için dikey ekranlara özel üretilmiş 27 doğal 9:16 HD dikey sahne varyasyonu (*_portrait_hd.jpg) eklendi.',
      'Dikey (500 Kule) bölümlerinde arka planın yakınlaşıp kesilmesine yol açan sabit çerçeve yerine gerçek ekran alanına (visibleWorldRect) çentikten alt çubuğa sıfır boşlukla tam oturan dinamik kamera ölçeklemesi devreye alındı.',
      'Canlı projektör huzmeleri, tribün flaşları, LED saha şeritleri ve biyom/hava efektleri (LiveBackdropFx) dikey 9:16 oranlarına göre yeniden kalibre edildi; geniş masaüstü ekranlarda dikey kule sınırlarını çerçeveleyen sinematik yan kanatlar eklendi.',
      'Mağaza ekranındaki Stadyum ve Tema vitrinine tek dokunuşla 16:9 (Yatay) ve 9:16 (Dikey) canlı önizleme geçiş butonu eklendi.'
    ],
    itemsEn: [
      'Added 27 native photorealistic 9:16 vertical HD backdrop variations (*_portrait_hd.jpg) powering all 10 HD Stadiums and 50 Open-World Themes in Portrait Tower mode.',
      'Upgraded FieldBackground to fit the exact device visibleWorldRect edge-to-edge (eliminating horizontal over-cropping on 9:19.5 phones and side gaps on wide desktop monitors).',
      'Calibrated LiveBackdropFx stadium crowd flashes, LED perimeter ribbons, floodlight cones, and weather particles for vertical 9:16 proportions, plus added a 16:9 / 9:16 live preview toggle in the Shop.'
    ]
  },
  {
    build: 59,
    version: 'v1.1.0',
    dateTr: '27 Aralık 2026',
    dateEn: 'Dec 27, 2026',
    isLatest: false,
    badgeColor: 'green',
    tagTr: 'CANLI STADYUM & ATMOSFER',
    tagEn: 'LIVING STADIUMS & FX',
    titleTr: '60–120 FPS Canlı Stadyum Tribünleri, Projektörler & 3D Derinlik Paralaksı',
    titleEn: '60–120 FPS Living Stadiums, Volumetric Floodlights & 3D Depth Parallax',
    itemsTr: [
      '0 MB ek boyutla 10 HD Stadyum ve 50 Açık Dünya Temasının tamamına 60–120 FPS canlı GPU atmosfer katmanı (LiveBackdropFx) eklendi.',
      'Tribünlerde çakan taraftar kamera flaşları (şut ve gol anında coşkusu 3 katına çıkar!), salınan projektör huzmeleri ve akan UEFA tarzı LED saha kenarı ışık dalgası devreye alındı.',
      'Her sahaya özel biyom hayatı: yağmur ve çim sıçrama halkaları, çift katmanlı kar + Kuzey Işıkları (Aurora), volkan kıvılcımları ve magma nabzı, uzayda kayan yıldızlar, okyanus pırıltıları ve su altı ışık kırılmaları eklendi.',
      'Maç içinde topun uçuşuna tepki veren 3D derinlik paralaksı; Ana Menü lobisinde ve Mağaza önizleme kartlarında seçili stadyum/temayı canlı yaşatan sinematik kamera nefesi aktif edildi.'
    ],
    itemsEn: [
      'Added zero-bloat 60–120 FPS GPU live atmosphere overlays (LiveBackdropFx) across all 10 HD Stadiums and 50 Open-World Themes.',
      'Grandstand crowd camera flashes (erupting 3x faster on shots and goals!), sweeping floodlight god-rays, and traveling LED perimeter board waves.',
      'Bespoke biome life: rain with wet-turf splash ripples, multi-depth snow & undulating Aurora Borealis, rising volcano embers, shooting meteors, ocean sun-glints, and underwater caustics.',
      'Ball-reactive 3D depth parallax in matches plus live cinema-breathing stadium & theme previews in the Main Menu Lobby, Shop, and Official Website.'
    ]
  },
  {
    build: 58,
    version: 'v1.1.0',
    dateTr: '26 Aralık 2026',
    dateEn: 'Dec 26, 2026',
    isLatest: false,
    badgeColor: 'green',
    tagTr: 'ZIRH & BÜTÜNLÜK',
    tagEn: 'INTEGRITY SHIELD',
    titleTr: 'Doğrudan ARM64 İmza Doğrulaması & Sunucu Sertifika Kilidi',
    titleEn: 'Direct ARM64 Signature Verification & Server Attestation',
    itemsTr: [
      'Android paketlerinde Java/Smali katmanına güvenmeden doğrudan çekirdek (/proc/self/maps) üzerinden APK Sig Block 42 X.509 sertifikasını okuyan ARM64 doğrulayıcı eklendi.',
      'iOS tarafında çalışma zamanı dinamik kütüphane enjeksiyon taraması devreye alındı.',
      'Supabase sunucu taraflı sertifika ve paket doğrulaması (verify_app_session) ile resmi olmayan modlu paketlere tam ekran kilit ve mağaza/bulut koruması getirildi.',
      'Web sürümünde eski derlemelerin önbellekte takılmasını önleyen anlık sürüm yenileme altyapısına geçildi.'
    ],
    itemsEn: [
      'Added direct ARM64 POSIX APK Sig Block 42 X.509 certificate verification bypassing Java/Smali wrappers.',
      'Enabled runtime dynamic library injection scanning on iOS.',
      'Connected server-side certificate & bundle attestation (verify_app_session) with a 32-language tamper lock screen and economy/cloud write guards.',
      'Eliminated browser Service Worker cache lag so web players always load the latest build immediately.'
    ]
  },
  {
    build: 57,
    version: 'v1.1.0',
    dateTr: '26 Aralık 2026',
    dateEn: 'Dec 26, 2026',
    isLatest: false,
    badgeColor: 'blue',
    tagTr: 'ÇEVRİMİÇİ DÖNGÜ & WEB VİTRİN',
    tagEn: 'HYBRID ONLINE & SHOWCASE SITE',
    titleTr: 'Saat Hilesine Bağışık Hibrit Yaşam Döngüsü & Resmi Tanıtım Sitesi',
    titleEn: 'Clock-Tamper-Proof Hybrid Online Lifecycle & Official Showcase Website',
    itemsTr: [
      'Yeni oyuncular için ilk 15 bölüm tamamen çevrimdışı (uçak ve metro dostu) olarak yapılandırıldı.',
      '16. bölümden itibaren telefon tarihini ileri almaya ve yeniden başlatmaya %100 bağışık donanım saati sayacı + 20 dk / 5 maç bağlantı kopma toleransı eklendi.',
      'Canlı interaktif mini saha, gerçek zamanlı liderlik tablosu ve hayalet düello başlatıcı içeren resmi tanıtım sitesi yayına alındı.'
    ],
    itemsEn: [
      'First 15 progression levels play 100% offline with zero friction.',
      'Added hardware-monotonic 3-minute offline cooldown (immune to phone date/time changes and reboots) plus 20-min / 5-match signal-drop grace leases.',
      'Launched the official showcase website featuring an interactive HTML5 mini-pitch, live Supabase leaderboard, and Ghost Duel code launcher.'
    ]
  },
  {
    build: 56,
    version: 'v1.1.0',
    dateTr: '26 Aralık 2026',
    dateEn: 'Dec 26, 2026',
    isLatest: false,
    badgeColor: 'purple',
    tagTr: 'ŞİFRELEME & REKABET',
    tagEn: 'ENCRYPTION & FAIR PLAY',
    titleTr: 'Donanım Tabanlı AES-256-GCM Kayıt Kasası & Rekabetçi İpucu Modeli',
    titleEn: 'Hardware AES-256-GCM Save Vault & Competitive Hint Model',
    itemsTr: [
      'Altın, yıldız, joker ve kozmetik kayıtları Android Keystore ve iOS Keychain donanım anahtarlarıyla AES-256-GCM formatında mühürlendi.',
      'Bellek içi dinamik XOR + kanarya maskelemesi (ProtectedInt) ve makine kodu karartma (--obfuscate) entegre edildi.',
      'Rekabeti artırmak için ipuçları yalnızca her modun ilk 5 öğretici bölümüyle sınırlandırıldı; 6. bölümden sonrası tamamen oyuncu becerisine bırakıldı.'
    ],
    itemsEn: [
      'Sealed all 11 economy and progression keys inside hardware-backed Android Keystore and iOS Keychain AES-256-GCM vaults.',
      'Added CSPRNG dual-share RAM integer masking (ProtectedInt) and native Dart AOT code obfuscation.',
      'Restricted optional hints strictly to the first 5 tutorial stages per mode — levels 6+ are 100% pure player skill.'
    ]
  },
  {
    build: 55,
    version: 'v1.1.0',
    dateTr: '26 Aralık 2026',
    dateEn: 'Dec 26, 2026',
    isLatest: false,
    badgeColor: 'gold',
    tagTr: '3D KARAKTER & FİZİK DENETİMİ',
    tagEn: '3D RIGGING & ENGINE AUDIT',
    titleTr: '3D Kadın Futbolcu İskelet İyileştirmesi & 82 Maddelik Müfettiş Paketi',
    titleEn: 'Female 3D Athlete Rigging Polish & 82-Point Zero-Tolerance Audit',
    itemsTr: [
      'Kadın 3D karakterin omuz/dirsek iskelet ağırlıkları yeniden kalibre edilerek tüm şut ve sevinç pozlarında doğal kol deformasyonu sağlandı.',
      'Yeni 4. taktik joker "Süre Dondur" (sayacı 5.5 sn durdurur + 8 sn ekler) eklendi; "Kaleci Dondur" artık kaleciyi ve hareketli engelleri fiziksel olarak donduruyor.',
      '32 dil çeviri eşitliği, Arapça/Farsça/İbranice sağdan-sola (RTL) arayüz hizalamaları, 60–120 FPS bellek temizliği ve tam hesap silme doğrulandı.'
    ],
    itemsEn: [
      'Recalibrated shoulder and elbow skinning pivots on the female 3D athlete across all kick and celebration poses.',
      'Added 4th tactical power-up "Chrono Freeze" (+8s & 5.5s timer freeze) while "Freeze Keeper" physically freezes keepers and moving obstacles.',
      'Completed an 82-point audit across 32 languages, RTL layouts, 60–120 FPS memory disposal, and full in-app account deletion.'
    ]
  },
  {
    build: 53,
    version: 'v1.1.0',
    dateTr: '25–26 Aralık 2026',
    dateEn: 'Dec 25–26, 2026',
    isLatest: false,
    badgeColor: 'green',
    tagTr: 'ÇAPRAZ PLATFORM & TOPLULUK',
    tagEn: 'CROSS-PLATFORM & COMMUNITY',
    titleTr: 'Apple/Google Bulut Kayıt, Topluluk Arenası, Hayalet Düello & 50 Forma',
    titleEn: 'Apple/Google Cloud Sync, Community Arena, Ghost Duels & 50 Kits',
    itemsTr: [
      'Apple, Google ve E-posta Tek Kullanımlık Kod (OTP) ile iOS, Android ve Web arasında anlık bulut kayıt eşitlemesi kuruldu.',
      'Erkek & Kadın 3D futbolcu seçimi, 50 kulüp/ülke forması, 10 HD stadyum ve 2.500+ fizik doğrulamalı bölüm tamamlandı.',
      'Bölüm Editörü, oynandıkça telif altını kazandıran Topluluk Arenası, tek linkli Hayalet Düello ve 7 aşamalı Haftalık Hava Durumu Kupası açıldı.'
    ],
    itemsEn: [
      'Launched cross-platform Cloud Save across iOS, Android, and Web via Sign in with Apple, Google Sign-In, and Email OTP.',
      'Streamlined 3D Male & Female athletes paired with 50 kits, 10 HD stadiums, and 2,500+ solver-verified stages.',
      'Opened the Level Editor, royalty-paying Community Arena, shareable Ghost Duel links, and 7-stage Weekly Weather Cup.'
    ]
  }
];
