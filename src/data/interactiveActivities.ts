export interface TimelineEra {
  id: string
  period: string
  titleMs: string
  titleAr: string
  adabMeaningMs: string
  adabMeaningAr: string
  newThemesMs: string[]
  keyFigures: string[]
  highlightFactMs: string
  chapterId?: string
  colorClass: string
}

export const LITERARY_TIMELINE: TimelineEra[] = [
  {
    id: 'jahiliyyah',
    period: '~150-200 Tahun Sblm Islam',
    titleMs: '1. Zaman Jahiliyyah',
    titleAr: 'العصر الجاهلي',
    adabMeaningMs: 'Jamuan makan / jemputan (المأدبة)',
    adabMeaningAr: 'الدعوة إلى الطعام (المأدبة)',
    newThemesMs: ['Ghazal (Sarih & Afif)', 'Fakhr & Hamasah', 'Wasf (Kuda & Alam)', 'I\'tidhar (al-Nabighah)', 'Khitabah, Amthal & Wasaya'],
    keyFigures: ['Imru\' al-Qays', 'Antarah ibn Shaddad', 'Zuhayr b. Abi Sulma', 'Quss ibn Sa\'idah', 'Dhu al-Isba\''],
    highlightFactMs: 'Puncak syair lisan (Mu\'allaqat 7/10) dan Pasar Ukaz sebagai medan penyatuan bahasa Arab.',
    chapterId: 'a4-bab-1',
    colorClass: 'bg-amber-700',
  },
  {
    id: 'sadr-islam',
    period: 'Bi\'thah - 40/41H',
    titleMs: '2. Zaman Sadr al-Islam',
    titleAr: 'عصر صدر الإسلام',
    adabMeaningMs: 'Didikan, akhlak & tatasusila',
    adabMeaningAr: 'التعليم والتثقيف والخلق',
    newThemesMs: ['Syair Dakwah, Jihad & Futuhat', 'Syair Zuhud & Wa\'z', 'Khitabah Agama & Politik', 'Kitabah Wahyu & Surat Rasmi'],
    keyFigures: ['Hassan ibn Thabit', 'Ka\'b ibn Zuhayr', 'Abu Bakr al-Siddiq r.a.', 'Umar al-Khattab r.a.'],
    highlightFactMs: 'Al-Quran melembutkan lafaz keras; muncul istilah Khutbah Batra\' & Syauha\' serta 42 penulis zaman Nabi SAW.',
    chapterId: 'a4-bab-3',
    colorClass: 'bg-teal-700',
  },
  {
    id: 'umawi',
    period: '41H - 132H',
    titleMs: '3. Zaman Umawi',
    titleAr: 'العصر الأموي',
    adabMeaningMs: 'Pengajaran & pendidikan anak khalifah (المؤدّبون)',
    adabMeaningAr: 'المعنى الخلقي والتعليمي (المؤدّبون)',
    newThemesMs: ['Syair Siyasi (4 Parti)', 'Naqa\'id (Sama Wazan & Qafiyah)', 'Ghazal Bebas (Abith & Udhri)', 'Syair Syu\'ubiyyah', 'Kitabah Diwaniyyah & Tauqi\'at'],
    keyFigures: ['Jarir & al-Farazdaq', 'Al-Ruqayyat', 'Al-Hajjaj ibn Yusuf', 'Al-Hasan al-Basri', 'Abd al-Hamid al-Katib'],
    highlightFactMs: 'Pengaraban Diwan Kharaj oleh Abdul Malik b. Marwan & lahirnya perintis surat seni Abd al-Hamid al-Katib.',
    chapterId: 'a4-bab-5',
    colorClass: 'bg-orange-700',
  },
  {
    id: 'abbasi',
    period: '132H - 656H',
    titleMs: '4. Zaman Abbasiyyah',
    titleAr: 'العصر العباسي',
    adabMeaningMs: 'Mengambil sedikit daripada setiap ilmu & seni',
    adabMeaningAr: 'الأخذ من كل علم وفن بطرف',
    newThemesMs: ['Khamriyyat & Zuhd', 'Syair Ta\'limi (Nazam Ilmu)', 'Ritha\' al-Mudun', 'Mazhab Badi\'', 'Seni Maqamah (al-Hamadhani)'],
    keyFigures: ['Abu Tammam', 'Al-Buhturi', 'Al-Mutanabbi', 'Al-Ma\'arri', 'Al-Jahiz', 'Badi\' al-Zaman'],
    highlightFactMs: 'Zaman keemasan terjemahan (Dar al-Hikmah), kemunculan "Segitiga Syair Abbasi", dan kesatuan tema.',
    chapterId: 'a5-bab-1',
    colorClass: 'bg-blue-700',
  },
  {
    id: 'mamluki',
    period: '648H - 923H',
    titleMs: '5. Zaman Mamluki',
    titleAr: 'العصر المملوكي',
    adabMeaningMs: 'Khazanah ilmu, ensiklopedia & seni Badi\'',
    adabMeaningAr: 'عصر الموسوعات وديوان الإنشاء',
    newThemesMs: ['Mada\'ih Nabawiyyah (Burdah)', 'Badi\'iyyat (al-Hilli)', 'Khayal al-Zill (Ibn Daniyal)', 'Tasytir & Takhmis', 'Ensiklopedia Besar'],
    keyFigures: ['Imam al-Busiri', 'Safiyy al-Din al-Hilli', 'Ibn al-Wardi', 'Ibn Abd al-Zahir', 'Al-Qalqasyandi'],
    highlightFactMs: 'Buat PERTAMA KALI dalam sejarah Arab, NATHAR mengatasi SYAIR di Mesir & Syam selepas kejatuhan Baghdad.',
    chapterId: 'a5-bab-3',
    colorClass: 'bg-violet-700',
  },
  {
    id: 'andalus',
    period: '92H - 897H',
    titleMs: '6. Zaman Andalus',
    titleAr: 'العصر الأندلسي',
    adabMeaningMs: 'Seni bahasa halus berpadu alam & muzik',
    adabMeaningAr: 'الأدب الأندلسي والموشحات',
    newThemesMs: ['Syair Tabi\'ah (Alam)', 'Ritha\' al-Mudun (Ratapan Kota)', 'Seni Muwasysyahat & Zajal', 'Falsafah Qasasi (Hayy ibn Yaqzan)'],
    keyFigures: ['Ibn Abd Rabbih', 'Ibn Zaydun', 'Ibn Khafajah', 'Ibn Ammar', 'Abu al-Tayyib al-Rundi', 'Ibn Tufayl'],
    highlightFactMs: 'Mengatasi Masyriq dalam Syair Alam & Ratapan Kota serta mencipta Muwasysyahat (6 Aqfal, 5 Adwar).',
    chapterId: 'a5-bab-5',
    colorClass: 'bg-indigo-700',
  },
  {
    id: 'moden',
    period: '1213H - Kini',
    titleMs: '7. Zaman Uthmani & Moden',
    titleAr: 'العصر العثماني والحديث',
    adabMeaningMs: 'Kalam baligh (syair/nathar) yang menyentuh emosi pembaca & pendengar',
    adabMeaningAr: 'الكلام الإنشائي البليغ المؤثر في العواطف',
    newThemesMs: ['Sastera Moden & Kritikan Kontemporari', 'Kajian Analitikal Balaghah (Prof. Dr. Muhammad Abu Musa)'],
    keyFigures: ['Prof. Dr. Muhammad Muhammad Abu Musa', 'Mahmud Sami al-Barudi', 'Ahmad Syauqi'],
    highlightFactMs: 'Takrif moden Adab diguna pakai dalam kajian kesusasteraan Arab hari ini.',
    chapterId: 'b4-bab-1',
    colorClass: 'bg-stone-700',
  },
]

export interface RukunToken {
  textAr: string
  role?: 'musnadIlaih' | 'musnad' | 'taukid' | 'maqsur' | 'maqsurAlaih' | 'tariq' | 'musyabbah' | 'musyabbahBih' | 'adah' | 'wajh'
  labelMs?: string
}

export interface ColorCodedSentence {
  id: string
  chapterId: string
  topicMs: string
  category: 'Musnad' | 'Taukid' | 'Qasr' | 'Tasybih'
  translationMs: string
  explanationMs: string
  tokens: RukunToken[]
}

export const COLOR_CODED_SENTENCES: ColorCodedSentence[] = [
  {
    id: 'cc-1',
    chapterId: 'b4-bab-7',
    topicMs: 'Musnad Ilaih vs Musnad (Jumlah Ismiyyah)',
    category: 'Musnad',
    translationMs: 'Muhammad itu pesuruh Allah.',
    explanationMs: '«محمدٌ» ialah Musnad Ilaih (subjek yang dihukumkan), manakala «رسولُ الله» ialah Musnad (predikat/khabar).',
    tokens: [
      { textAr: 'مُحَمَّدٌ', role: 'musnadIlaih', labelMs: 'Musnad Ilaih' },
      { textAr: 'رَسُولُ اللَّهِ', role: 'musnad', labelMs: 'Musnad' },
    ],
  },
  {
    id: 'cc-2',
    chapterId: 'b4-bab-8',
    topicMs: 'Taqdim Al-Musnad (Takhsis)',
    category: 'Musnad',
    translationMs: 'Hanya milik Allah kerajaan langit dan bumi.',
    explanationMs: 'Jar wa Majrur «لِلَّهِ» ialah Musnad yang didahulukan untuk tujuan Takhsis (pengkhususan).',
    tokens: [
      { textAr: 'لِلَّهِ', role: 'musnad', labelMs: 'Musnad (Didahulukan)' },
      { textAr: 'مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ', role: 'musnadIlaih', labelMs: 'Musnad Ilaih' },
    ],
  },
  {
    id: 'cc-3',
    chapterId: 'b4-bab-3',
    topicMs: 'Khabar Inkari (3 Alat Taukid)',
    category: 'Taukid',
    translationMs: 'Sesungguhnya Tuhan kamu benar-benar Esa. [Al-Saffat: 4]',
    explanationMs: 'Terdapat 3 penegas: (1) إِنَّ, (2) لَـ (Lam Taukid), dan (3) Jumlah Ismiyyah.',
    tokens: [
      { textAr: 'إِنَّ', role: 'taukid', labelMs: 'Alat Taukid 1' },
      { textAr: 'إِلَهَكُمْ', role: 'musnadIlaih', labelMs: 'Musnad Ilaih' },
      { textAr: 'لَـ', role: 'taukid', labelMs: 'Alat Taukid 2 (Lam)' },
      { textAr: 'وَاحِدٌ', role: 'musnad', labelMs: 'Musnad' },
    ],
  },
  {
    id: 'cc-4',
    chapterId: 'b5-bab-2',
    topicMs: 'Uslub Al-Qasr (Jalan Nafi & Istithna\')',
    category: 'Qasr',
    translationMs: 'Dan tidaklah Muhammad itu melainkan seorang rasul. [Ali \'Imran: 144]',
    explanationMs: 'Qasr Mawsuf \'ala Sifah: Maqsur = مُحَمَّدٌ, Maqsur \'Alaih = رَسُولٌ (terletak selepas إِلَّا).',
    tokens: [
      { textAr: 'وَمَا', role: 'tariq', labelMs: 'Tariq (Nafi)' },
      { textAr: 'مُحَمَّدٌ', role: 'maqsur', labelMs: 'Maqsur' },
      { textAr: 'إِلَّا', role: 'tariq', labelMs: 'Tariq (Istithna\')' },
      { textAr: 'رَسُولٌ', role: 'maqsurAlaih', labelMs: 'Maqsur \'Alaih' },
    ],
  },
  {
    id: 'cc-5',
    chapterId: 'b5-bab-2',
    topicMs: 'Uslub Al-Qasr (Jalan Innama)',
    category: 'Qasr',
    translationMs: 'Sesungguhnya yang takut kepada Allah daripada hamba-Nya hanyalah para ulama. [Fatir: 28]',
    explanationMs: 'Bagi jalan إِنَّمَا, Maqsur \'Alaih sentiasa terletak di hujung ayat iaitu «الْعُلَمَاءُ».',
    tokens: [
      { textAr: 'إِنَّمَا', role: 'tariq', labelMs: 'Tariq (Innama)' },
      { textAr: 'يَخْشَى اللَّهَ مِنْ عِبَادِهِ', role: 'maqsur', labelMs: 'Maqsur' },
      { textAr: 'الْعُلَمَاءُ', role: 'maqsurAlaih', labelMs: 'Maqsur \'Alaih (Hujung)' },
    ],
  },
  {
    id: 'cc-6',
    chapterId: 'b5-bab-5',
    topicMs: '4 Rukun Tasybih Lengkap (Mursal Mufassal)',
    category: 'Tasybih',
    translationMs: 'Muhammad itu seperti singa dalam keberanian.',
    explanationMs: 'Keempat-empat rukun zahir disebut: Musyabbah, Adah, Musyabbah Bih, dan Wajh Syabah.',
    tokens: [
      { textAr: 'مُحَمَّدٌ', role: 'musyabbah', labelMs: 'Musyabbah' },
      { textAr: 'كَـ', role: 'adah', labelMs: 'Adah Tasybih' },
      { textAr: 'الْأَسَدِ', role: 'musyabbahBih', labelMs: 'Musyabbah Bih' },
      { textAr: 'فِي الشَّجَاعَةِ', role: 'wajh', labelMs: 'Wajh Syabah' },
    ],
  },
  {
    id: 'cc-7',
    chapterId: 'b5-bab-5',
    topicMs: 'Tasybih Baligh (Buang Adah & Wajh Syabah)',
    category: 'Tasybih',
    translationMs: 'Ilmu itu adalah kehidupan.',
    explanationMs: 'Hanya tinggal Musyabbah dan Musyabbah Bih; paling baligh kerana meniadakan pemisah.',
    tokens: [
      { textAr: 'الْعِلْمُ', role: 'musyabbah', labelMs: 'Musyabbah' },
      { textAr: 'حَيَاةٌ', role: 'musyabbahBih', labelMs: 'Musyabbah Bih' },
    ],
  },
]

export interface ComparePair {
  id: string
  titleMs: string
  moduleLabel: string
  chapterId: string
  leftTitleMs: string
  leftTitleAr: string
  leftPoints: string[]
  leftExampleAr: string
  rightTitleMs: string
  rightTitleAr: string
  rightPoints: string[]
  rightExampleAr: string
  spmTrapMs: string
}

export const COMPARE_PAIRS: ComparePair[] = [
  {
    id: 'cmp-1',
    titleMs: 'Ibahah vs Takhyir (Makna Majazi Al-Amr)',
    moduleLabel: 'Balaghah T4 · Bab 5',
    chapterId: 'b4-bab-5',
    leftTitleMs: 'Al-Ibahah (Keharusan)',
    leftTitleAr: 'الإباحة',
    leftPoints: ['Izin buat dan izin tinggal', 'BOLEH menghimpunkan kedua-dua perkara serentak'],
    leftExampleAr: '﴿وَكُلُوا وَاشْرَبُوا﴾ [البقرة: ١٨٧]',
    rightTitleMs: 'Al-Takhyir (Pilihan)',
    rightTitleAr: 'التخيير',
    rightPoints: ['Memilih salah satu sahaja', 'TIDAK BOLEH menghimpunkan kedua-duanya'],
    rightExampleAr: 'تزوّج هنداً أو أختها / ﴿فَانْكِحُوا مَا طَابَ لَكُمْ﴾',
    spmTrapMs: 'Uji dengan soalan: "Bolehkah buat kedua-duanya sekali?" Jika YA -> Ibahah; jika TIDAK -> Takhyir!',
  },
  {
    id: 'cmp-2',
    titleMs: 'Hasywu vs Tatwil (Kecacatan Lebihan Lafaz)',
    moduleLabel: 'Balaghah T5 · Bab 4',
    chapterId: 'b5-bab-4',
    leftTitleMs: 'Al-Hasywu (Lebihan Tertentu)',
    leftTitleAr: 'الحشو (زيادة متعينة)',
    leftPoints: ['Tambahan lafaz yang TERTENTU dikenal pasti mana yang lebih', 'Tiada faedah balaghah (dicela)'],
    leftExampleAr: 'صداع (الرأس) / وأعلم علم اليوم والأمس (قبله)',
    rightTitleMs: 'Al-Tatwil (Lebihan Tidak Tertentu)',
    rightTitleAr: 'التطويل (زيادة غير متعينة)',
    rightPoints: ['Tambahan 2 perkataan seerti (mutaradifain)', 'TIDAK TERTENTU mana satu yang lebih'],
    rightExampleAr: 'وألفى قولها (كذباً وميناً) / (النأي والبعد)',
    spmTrapMs: 'Ingat: "Sakit kepala (صداع الرأس)" -> tentu perkataan الرأس yang lebih = Hasywu! "Dusta & bohong (كذباً وميناً)" -> tak tentu mana satu = Tatwil!',
  },
  {
    id: 'cmp-3',
    titleMs: 'Istib\'ad vs Istibtha\' (Tujuan Istifham)',
    moduleLabel: 'Balaghah T4 · Bab 6',
    chapterId: 'b4-bab-6',
    leftTitleMs: 'Al-Istib\'ad (Dianggap Mustahil)',
    leftTitleAr: 'الاستبعاد',
    leftPoints: ['Perkara yang tidak dijangka / dianggap mustahil berlaku', 'Sering diucapkan oleh orang yang ragu/ingkar'],
    leftExampleAr: '﴿أَإِذَا مِتْنَا وَكُنَّا تُرَاباً﴾ [ق: ٣]',
    rightTitleMs: 'Al-Istibtha\' (Terasa Lambat)',
    rightTitleAr: 'الاستبطاء',
    rightPoints: ['Perkara yang DIYAKINI pasti berlaku', 'Tetapi terasa lambat tiba kerana ujian berat'],
    rightExampleAr: '﴿مَتَى نَصْرُ اللَّهِ﴾ [البقرة: ٢١٤]',
    spmTrapMs: 'Istib\'ad = mustahil (hari bangkit bagi kafir); Istibtha\' = pasti berlaku tapi lambat (pertolongan Allah bagi mukmin).',
  },
  {
    id: 'cmp-4',
    titleMs: 'Kuda Imru\' al-Qays vs Kuda Antarah',
    moduleLabel: 'Adab & Nusus T4 · Bab 2',
    chapterId: 'a4-bab-2',
    leftTitleMs: 'Kuda Imru\' al-Qays (Wasf)',
    leftTitleAr: 'فرس امرئ القيس (للصيد)',
    leftPoints: ['Untuk pemburuan & hiburan awal pagi', 'Fokus kepada kepantasan, kecantikan & kelincahan (مكرّ مفرّ)'],
    leftExampleAr: 'مِكَرٍّ مِفَرٍّ مُقْبِلٍ مُدْبِرٍ مَعاً ۞ كَجُلْمُودِ صَخْرٍ',
    rightTitleMs: 'Kuda Antarah (Fakhr)',
    rightTitleAr: 'فرس عنترة (للحرب)',
    rightPoints: ['Untuk medan peperangan & menyelamatkan kaum', 'Kuda hitam (الأدهم) yang berani merempuh tombak hingga bermandi darah'],
    rightExampleAr: 'حَتَّى تَسَرْبَلَ بِالدَّمِ',
    spmTrapMs: 'Soalan perbandingan Nusus Jahiliyyah kerap menyoal perbezaan fungsi & suasana kedua-dua kuda ini.',
  },
  {
    id: 'cmp-5',
    titleMs: 'Iraq vs Mesir-Syam pada Zaman Mamluki',
    moduleLabel: 'Adab T5 · Bab 3',
    chapterId: 'a5-bab-3',
    leftTitleMs: 'Iraq (Malap / خمود الأدب)',
    leftTitleAr: 'العراق وما حولها',
    leftPoints: ['Lumpuh akibat serangan Tartar ke atas Baghdad (656H)', 'Pembunuhan ulama & kitab dibuang ke Sungai Dajlah'],
    leftExampleAr: 'استيلاء التتار وإتلاف الكتب في دجلة',
    rightTitleMs: 'Mesir & Syam (Maju / نهضة)',
    rightTitleAr: 'مصر والشام (تحت حكم المماليك)',
    rightPoints: ['Menang atas Salib & Tartar; jadi tempat berlindung ulama', 'Buat PERTAMA KALI, Nathar mengatasi Syair (Diwan al-Insya\')'],
    rightExampleAr: 'رجحت كفة النثر على الشعر لأول مرة',
    spmTrapMs: 'Fakta paling kerap ditanya SPM: Di Mesir & Syam zaman Mamluki, Nathar mengatasi Syair buat pertama kali!',
  },
  {
    id: 'cmp-6',
    titleMs: 'Al-Kaf (الكاف) vs Ka\'anna (كأنّ) dalam Tasybih',
    moduleLabel: 'Balaghah T5 · Bab 5',
    chapterId: 'b5-bab-5',
    leftTitleMs: 'Huruf Al-Kaf (الكاف)',
    leftTitleAr: 'الكاف',
    leftPoints: ['Diikuti oleh MUSYABBAH BIH', 'Untuk tasybih tanpa syarat'],
    leftExampleAr: 'عليٌّ كالأسدِ (بعد الكاف: الأسد)',
    rightTitleMs: 'Huruf Ka\'anna (كأنّ)',
    rightTitleAr: 'كأنّ (أبلغ من الكاف)',
    rightPoints: ['Diikuti oleh MUSYABBAH', 'Syarat Tasybih: khabarnya mesti JAMID (jika Musytaq = sangkaan/الظن)'],
    rightExampleAr: 'كأنّ زيداً أسدٌ (تشبيه) | كأنك قائمٌ (ظن)',
    spmTrapMs: 'كأنّ lebih baligh daripada الكاف kerana gabungan (ك + أنّ), tetapi awas syarat khabar jamid!',
  },
]

export interface GeoLocation {
  id: string
  nameMs: string
  nameAr: string
  x: number
  y: number
  eraMs: string
  summaryMs: string
  figures: string[]
  chapterId: string
  colorHex: string
}

export const LITERARY_GEO_LOCATIONS: GeoLocation[] = [
  {
    id: 'andalus',
    nameMs: 'Andalus (Cordoba, Seville, Granada)',
    nameAr: 'الأندلس (قرطبة · إشبيلية · غرناطة)',
    x: 105,
    y: 120,
    eraMs: 'Zaman Andalus (92H-897H)',
    summaryMs: 'Pusat keindahan Syair Tabi\'ah, Ritha\' al-Mudun, seni Muwasysyahat, dan Perpustakaan al-Hakam (400,000 jilid).',
    figures: ['Ibn Abd Rabbih', 'Ibn Zaydun', 'Ibn Khafajah', 'Ibn Ammar', 'Abu al-Tayyib al-Rundi'],
    chapterId: 'a5-bab-5',
    colorHex: '#1D4ED8',
  },
  {
    id: 'kaherah',
    nameMs: 'Kaherah & Iskandariyah (Mesir)',
    nameAr: 'القاهرة والإسكندرية (مصر)',
    x: 340,
    y: 205,
    eraMs: 'Zaman Mamluki (648H-923H)',
    summaryMs: 'Pusat kebangkitan ilmu, ensiklopedia besar, Diwan al-Insya\' (Nathar mengatasi Syair), dan Mada\'ih Nabawiyyah.',
    figures: ['Imam al-Busiri', 'Ibn Nubatah al-Misri', 'Ibn Abd al-Zahir', 'Baha\' al-Din al-Subki'],
    chapterId: 'a5-bab-3',
    colorHex: '#6D28D9',
  },
  {
    id: 'damsyik',
    nameMs: 'Damsyik & Halab (Syam)',
    nameAr: 'دمشق وحلب (الشام)',
    x: 410,
    y: 145,
    eraMs: 'Zaman Umawi, Abbasi & Mamluki',
    summaryMs: 'Ibu kota Umawi (Damsyik) dan istana Sayf al-Dawlah al-Hamdani (Halab) tempat al-Mutanabbi & Ibn Nubatah al-Khatib berkarya.',
    figures: ['Al-Khatib al-Qazwini', 'Al-Buhturi', 'Al-Mutanabbi (Halab)', 'Al-Ma\'arri (Ma\'arrat al-Nu\'man)'],
    chapterId: 'a4-bab-5',
    colorHex: '#B45309',
  },
  {
    id: 'baghdad',
    nameMs: 'Baghdad, Kufah & Basrah (Iraq)',
    nameAr: 'بغداد والكوفة والبصرة (العراق)',
    x: 495,
    y: 170,
    eraMs: 'Zaman Umawi & Abbasiyyah',
    summaryMs: 'Kota Dar al-Hikmah (Baghdad), mazhab Nahu Basrah & Kufah, Masjid Kufah (Khutbah al-Hajjaj), dan Basrah (al-Hasan al-Basri & al-Jahiz).',
    figures: ['Al-Hajjaj (Kufah)', 'Al-Hasan al-Basri', 'Al-Jahiz', 'Basysyar ibn Burd', 'Safiyy al-Din al-Hilli'],
    chapterId: 'a5-bab-1',
    colorHex: '#0F766E',
  },
  {
    id: 'hijaz',
    nameMs: 'Hijaz (Makkah, Madinah & Taif)',
    nameAr: 'الحجاز (مكة · المدينة · الطائف)',
    x: 435,
    y: 280,
    eraMs: 'Zaman Jahiliyyah, Sadr al-Islam & Umawi',
    summaryMs: 'Pusat wahyu al-Quran, khutbah Abu Bakr r.a., syair Hassan ibn Thabit, Ka\'b b. Zuhayr, dan Ghazal Abith zaman Umawi.',
    figures: ['Hassan ibn Thabit', 'Ka\'b ibn Zuhayr', 'Abu Bakr r.a. & Umar r.a.', 'Umar b. Abi Rabi\'ah'],
    chapterId: 'a4-bab-3',
    colorHex: '#047857',
  },
  {
    id: 'ukaz',
    nameMs: 'Pasar Ukaz & Najd (5 Wilayah Jahiliyyah)',
    nameAr: 'سوق عكاظ ونجد (العصر الجاهلي)',
    x: 470,
    y: 315,
    eraMs: 'Zaman Jahiliyyah',
    summaryMs: '5 Wilayah: Tihamah, Hijaz, Najd, Yaman, al-\'Arud. Pasar Ukaz ialah medan sastera terbesar (hakim: al-Nabighah; Khutbah Quss ibn Sa\'idah).',
    figures: ['Imru\' al-Qays', 'Antarah ibn Shaddad', 'Quss ibn Sa\'idah', 'Al-Nabighah al-Dhubyani'],
    chapterId: 'a4-bab-1',
    colorHex: '#D97706',
  },
]

export interface DragDropItem {
  id: string
  textAr: string
  hintMs: string
  bucketId: string
}

export interface DragDropSet {
  id: string
  titleMs: string
  subtitleMs: string
  buckets: { id: string; labelMs: string; labelAr: string }[]
  items: DragDropItem[]
}

export const DRAG_DROP_SETS: DragDropSet[] = [
  {
    id: 'dd-khabar',
    titleMs: 'Klasifikasi 3 Adhrub al-Khabar (0-1-2+)',
    subtitleMs: 'Seret atau klik ayat ke dalam kategori Ibtida\'i, Talabi, atau Inkari.',
    buckets: [
      { id: 'ibtidai', labelMs: 'Ibtida\'i (0 Taukid)', labelAr: 'الضرب الابتدائي' },
      { id: 'talabi', labelMs: 'Talabi (1 Taukid)', labelAr: 'الضرب الطلبي' },
      { id: 'inkari', labelMs: 'Inkari (2+ Taukid)', labelAr: 'الضرب الإنكاري' },
    ],
    items: [
      { id: 'k1', textAr: 'قَامَ زَيْدٌ', hintMs: 'Zaid telah berdiri', bucketId: 'ibtidai' },
      { id: 'k2', textAr: 'مُحَمَّدٌ مُهَذَّبٌ', hintMs: 'Muhammad berbudi pekerti', bucketId: 'ibtidai' },
      { id: 'k3', textAr: 'قَدْ قَامَ زَيْدٌ', hintMs: '1 taukid: قد', bucketId: 'talabi' },
      { id: 'k4', textAr: 'إِنَّ مُحَمَّداً مُهَذَّبٌ', hintMs: '1 taukid: إنّ', bucketId: 'talabi' },
      { id: 'k5', textAr: '﴿إِنَّ إِلَهَكُمْ لَوَاحِدٌ﴾', hintMs: '3 taukid: إنّ + اللام + اسمية', bucketId: 'inkari' },
      { id: 'k6', textAr: 'وَاللَّهِ لَقَدْ قَامَ زَيْدٌ', hintMs: 'Sumpah + لام + قد', bucketId: 'inkari' },
    ],
  },
  {
    id: 'dd-majaz',
    titleMs: '5 Hubungan (\'Alaqat) Majaz \'Aqli',
    subtitleMs: 'Kelaskan contoh ayat mengikut \'Alaqah yang tepat (S-F-M-Z-M).',
    buckets: [
      { id: 'sabab', labelMs: 'Sababiyyah', labelAr: 'السببية' },
      { id: 'fail', labelMs: 'Fa\'iliyyah', labelAr: 'الفاعلية' },
      { id: 'maful', labelMs: 'Maf\'uliyyah', labelAr: 'المفعولية' },
      { id: 'zaman', labelMs: 'Zamaniyyah', labelAr: 'الزمانية' },
      { id: 'makan', labelMs: 'Makaniyyah', labelAr: 'المكانية' },
    ],
    items: [
      { id: 'm1', textAr: 'بَنَى الأَمِيرُ المَدِينَةَ', hintMs: 'Pemerintah pemberi arahan', bucketId: 'sabab' },
      { id: 'm2', textAr: '﴿حِجَاباً مَسْتُوراً﴾', hintMs: 'Isim maf\'ul bermaksud fa\'il (ساتراً)', bucketId: 'fail' },
      { id: 'm3', textAr: '﴿عِيشَةٍ رَاضِيَةٍ﴾', hintMs: 'Isim fa\'il bermaksud maf\'ul (مرضية)', bucketId: 'maful' },
      { id: 'm4', textAr: 'نَهَارُهُ صَائِمٌ', hintMs: 'Disandarkan kepada waktu siang', bucketId: 'zaman' },
      { id: 'm5', textAr: 'جَرَى النَّهْرُ', hintMs: 'Disandarkan kepada tempat (sungai)', bucketId: 'makan' },
    ],
  },
  {
    id: 'dd-fasl-wasl',
    titleMs: 'Al-Fasl (Pisah) vs Al-Wasl (Sambung Waw)',
    subtitleMs: 'Tentukan sama ada contoh ayat di bawah wajib Al-Fasl atau Al-Wasl.',
    buckets: [
      { id: 'fasl', labelMs: 'Wajib Al-Fasl (Tanpa Waw)', labelAr: 'وجوب الفصل' },
      { id: 'wasl', labelMs: 'Wajib Al-Wasl (Dengan Waw)', labelAr: 'وجوب الوصل' },
    ],
    items: [
      { id: 'f1', textAr: '﴿فَمَهِّلِ الْكَافِرِينَ أَمْهِلْهُمْ رُوَيْداً﴾', hintMs: 'Kamal al-Ittisal (Taukid Lafzi)', bucketId: 'fasl' },
      { id: 'f2', textAr: '﴿فَقَالُوا سَلَاماً قَالَ سَلَامٌ﴾', hintMs: 'Syibh Kamal al-Ittisal (Jawapan)', bucketId: 'fasl' },
      { id: 'f3', textAr: 'لَا وَشَفَاهُ اللَّهُ', hintMs: 'Kamal Inqita\' dengan Iham (elak doa buruk)', bucketId: 'wasl' },
      { id: 'f4', textAr: '﴿وَاللَّهُ يَقْبِضُ وَيَبْسُطُ﴾', hintMs: 'Berkongsi hukum i\'rab (khabar)', bucketId: 'wasl' },
      { id: 'f5', textAr: '﴿إِنَّ الْأَبْرَارَ لَفِي نَعِيمٍ ۝ وَإِنَّ الْفُجَّارَ لَفِي جَحِيمٍ﴾', hintMs: 'Tawassut bainal Kamalain', bucketId: 'wasl' },
    ],
  },
  {
    id: 'dd-itnab',
    titleMs: 'Klasifikasi Jenis-Jenis Al-Itnab',
    subtitleMs: 'Padankan ayat al-Quran/hikmah dengan jenis Al-Itnab yang betul.',
    buckets: [
      { id: 'khas-am', labelMs: 'Khas selepas \'Am', labelAr: 'الخاص بعد العام' },
      { id: 'tawsyi', labelMs: 'Al-Tawsyi\'', labelAr: 'التوشيع' },
      { id: 'itirad', labelMs: 'Al-I\'tirad (Sisipan)', labelAr: 'الاعتراض' },
      { id: 'ihtiras', labelMs: 'Al-Ihtiras', labelAr: 'الاحتراس' },
    ],
    items: [
      { id: 'i1', textAr: '﴿حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَى﴾', hintMs: 'Solat Asar disebut semula', bucketId: 'khas-am' },
      { id: 'i2', textAr: 'العِلْمُ عِلْمَانِ: عِلْمُ الأَبْدَانِ وَعِلْمُ الأَدْيَانِ', hintMs: 'Muthanna ditafsir 2 kata', bucketId: 'tawsyi' },
      { id: 'i3', textAr: '﴿وَيَجْعَلُونَ لِلَّهِ الْبَنَاتِ سُبْحَانَهُ﴾', hintMs: 'Ayat sisipan penyucian', bucketId: 'itirad' },
      { id: 'i4', textAr: '﴿تَخْرُجْ بَيْضَاءَ مِنْ غَيْرِ سُوءٍ﴾', hintMs: 'Menepis sangkaan penyakit sopak', bucketId: 'ihtiras' },
    ],
  },
]

export interface ScrambleExercise {
  id: string
  titleMs: string
  titleAr: string
  badge: string
  lines: { id: string; ar: string; ms: string }[]
}

export const SCRAMBLE_EXERCISES: ScrambleExercise[] = [
  {
    id: 'scr-quss',
    titleMs: 'Khutbah Quss ibn Sa\'idah (Wajib Hafal Nathr)',
    titleAr: 'من خطب قُسِّ بن ساعدة الإيادي',
    badge: 'WAJIB HAFAL BPI (Topik 6)',
    lines: [
      { id: 'q1', ar: 'أَيُّهَا النَّاسُ، اسْمَعُوا وَعُوا، إِنَّهُ مَنْ عَاشَ مَاتَ، وَمَنْ مَاتَ فَاتَ، وَكُلُّ مَا هُوَ آتٍ آتٍ.', ms: '1) Wahai manusia, dengar dan fahamilah! Sesiapa hidup pasti mati...' },
      { id: 'q2', ar: 'لَيْلٌ دَاجٍ، وَنَهَارٌ سَاجٍ، وَسَمَاءٌ ذَاتُ أَبْرَاجٍ، وَنُجُومٌ تَزْهَرُ، وَبِحَارٌ تَزْخَرُ.', ms: '2) Malam gelap gelita, siang tenang, langit berbintang-bintang...' },
      { id: 'q3', ar: 'إِنَّ فِي السَّمَاءِ لَخَبَراً، وَإِنَّ فِي الأَرْضِ لَعِبَراً.', ms: '3) Sesungguhnya di langit ada berita dan di bumi ada pengajaran.' },
      { id: 'q4', ar: 'مَا بَالُ النَّاسِ يَذْهَبُونَ وَلَا يَرْجِعُونَ؟ أَرَضُوا بِالمُقَامِ فَأَقَامُوا أَمْ تُرِكُوا هُنَاكَ فَنَامُوا؟!', ms: '4) Mengapakah manusia pergi dan tidak kembali?' },
      { id: 'q5', ar: 'يَا مَعْشَرَ إِيَادٍ: أَيْنَ الآبَاءُ وَالأَجْدَادُ؟ طَحَنَهُمُ الدَّهْرُ بِكَلْكَلِهِ، وَمَزَّقَهُمْ بِتَطَاوُلِهِ.', ms: '5) Wahai kaum Iyad, di manakah datuk nenek? Masa telah mengisar mereka...' },
    ],
  },
  {
    id: 'scr-hassan',
    titleMs: 'Qasidah Hassan ibn Thabit: Bait 6-10 (Wajib Hafal Syair)',
    titleAr: 'مدح الرسول ﷺ وصحابته لحسان بن ثابت',
    badge: 'WAJIB HAFAL BPI (Topik 11)',
    lines: [
      { id: 'h1', ar: 'إِنْ كَانَ فِي النَّاسِ سَبَّاقُونَ بَعْدَهُمُ ۞ فَكُلُّ سَبْقٍ لِأَدْنَى سَبْقِهِمْ تَبَعُ', ms: 'Bait 6: Jika ada manusia mendahului kebaikan selepas mereka...' },
      { id: 'h2', ar: 'وَلَا يَضِنُّونَ عَنْ مَوْلًى بِفَضْلِهِمُ ۞ وَلَا يُصِيبُهُمُ فِي مَطْمَعٍ طَبَعُ', ms: 'Bait 7: Mereka tidak pernah bakhil memberikan kelebihan...' },
      { id: 'h3', ar: 'لَا يَجْهَلُونَ، وَإِنْ حَاوَلْتَ جَهْلَهُمُ ۞ فِي فَضْلِ أَحْلَامِهِمْ عَنْ ذَاكَ مُتَّسَعُ', ms: 'Bait 8: Mereka tidak bertindak jahil walaupun dicabar...' },
      { id: 'h4', ar: 'أَعِفَّةٌ ذُكِرَتْ فِي الوَحْيِ عِفَّتُهُمْ ۞ لَا يَطْمَعُونَ، وَلَا يُرْدِيهِمُ الطَّمَعُ', ms: 'Bait 9: Mereka golongan suci diri yang disebut dalam wahyu...' },
      { id: 'h5', ar: 'كَمْ مِنْ صَدِيقٍ لَهُمْ نَالُوا كَرَامَتَهُ ۞ وَمِنْ عَدُوٍّ عَلَيْهِمْ جَاهِدٍ جَدَعُوا', ms: 'Bait 10: Betapa ramai sahabat yang mereka muliakan...' },
    ],
  },
]

export interface TapTargetQuestion {
  id: string
  promptMs: string
  topicTag: string
  tokens: string[]
  correctIndex: number
  explanationMs: string
}

export const TAP_TARGET_QUESTIONS: TapTargetQuestion[] = [
  {
    id: 'tt-1',
    promptMs: 'Klik tepat pada perkataan yang menjadi MAQSUR \'ALAIH (المقصور عليه):',
    topicTag: 'Al-Qasr (Innama)',
    tokens: ['إِنَّمَا', 'يَخْشَى', 'اللَّهَ', 'مِنْ', 'عِبَادِهِ', 'الْعُلَمَاءُ'],
    correctIndex: 5,
    explanationMs: 'Bagi jalan «إِنَّمَا», Maqsur \'Alaih sentiasa terletak di HUJUNG ayat iaitu «الْعُلَمَاءُ».',
  },
  {
    id: 'tt-2',
    promptMs: 'Klik tepat pada perkataan yang menjadi MAQSUR \'ALAIH (المقصور عليه):',
    topicTag: 'Al-Qasr (\'Atf dengan لا)',
    tokens: ['الفَخْرُ', 'بِالعِلْمِ', 'لَا', 'بِالمَالِ'],
    correctIndex: 1,
    explanationMs: 'Bagi jalan \'Atf dengan «لَا», Maqsur \'Alaih sentiasa terletak SEBELUM «لَا» iaitu «بِالعِلْمِ».',
  },
  {
    id: 'tt-3',
    promptMs: 'Klik tepat pada perkataan yang menjadi WAJH SYABAH (وجه الشبه):',
    topicTag: 'Rukun Tasybih',
    tokens: ['مُحَمَّدٌ', 'كَالأَسَدِ', 'فِي', 'الشَّجَاعَةِ'],
    correctIndex: 3,
    explanationMs: '«الشَّجَاعَةِ» (keberanian) ialah sifat persamaan (Wajh Syabah) antara Muhammad dan singa.',
  },
  {
    id: 'tt-4',
    promptMs: 'Klik tepat pada ADAT ISTIFHAM yang bermaksud masa depan peristiwa dahsyat:',
    topicTag: 'Al-Istifham',
    tokens: ['يَسْأَلُ', 'أَيَّانَ', 'يَوْمُ', 'الْقِيَامَةِ'],
    correctIndex: 1,
    explanationMs: '«أَيَّانَ» (Ayyana) ialah Isim Istifham khusus untuk masa depan bagi peristiwa besar/dahsyat.',
  },
  {
    id: 'tt-5',
    promptMs: 'Klik tepat pada ALAT TAUKID dalam Khabar Talabi ini:',
    topicTag: 'Adhrub al-Khabar',
    tokens: ['قَدْ', 'قَامَ', 'زَيْدٌ'],
    correctIndex: 0,
    explanationMs: '«قَدْ» sebelum fi\'il madhi ialah 1 alat taukid yang menjadikan ayat ini Khabar Talabi.',
  },
  {
    id: 'tt-6',
    promptMs: 'Klik tepat pada AL-MUSNAD yang didahulukan untuk tujuan Takhsis:',
    topicTag: 'Ahwal al-Musnad',
    tokens: ['لَكُمْ', 'دِينُكُمْ', 'وَلِيَ', 'دِينِ'],
    correctIndex: 0,
    explanationMs: 'Jar wa Majrur «لَكُمْ» ialah Khabar Muqaddam (Al-Musnad) yang didahulukan bagi tujuan Takhsis.',
  },
  {
    id: 'tt-7',
    promptMs: 'Klik tepat pada ungkapan AL-I\'TIRAD (Ayat Sisipan Tanzih):',
    topicTag: 'Al-Itnab',
    tokens: ['وَيَجْعَلُونَ', 'لِلَّهِ', 'الْبَنَاتِ', 'سُبْحَانَهُ', 'وَلَهُم', 'مَّا', 'يَشْتَهُونَ'],
    correctIndex: 3,
    explanationMs: '«سُبْحَانَهُ» ialah ayat sisipan (الاعتراض) di tengah ayat untuk menyucikan Allah.',
  },
]
