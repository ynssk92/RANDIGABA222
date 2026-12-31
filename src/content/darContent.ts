import { Room, TimelineEvent, Review, GalleryItem, SiteSettings } from '../types';

export const SITE_SETTINGS: SiteSettings = {
  name: 'Dar Randigaba',
  address: '110 Rue Chef Aziz, 83000 Taroudant, Morocco',
  phone: '+212 6 71 83 80 08',
  email: 'contact@darrandigaba.com',
  whatsappMessage: 'Hello Dar Randigaba, I would like to inquire about staying with you in Taroudant.',
  instagram: 'https://instagram.com/darrandigaba',
  bookingComUrl: 'https://www.booking.com/hotel/ma/dar-randigaba.html',
  seoTitle: 'Dar Randigaba — Taroudant, Morocco | Artistic Moroccan Home & Slow Travel',
  seoDescription:
    'An authentic artistic Moroccan home in Taroudant with cobalt blue woodwork, rooftop terrace café, vinyl records lounge, and slow living above the red walls.',
};

export const DAR_ROOMS: Room[] = [
  {
    id: 'lalla-zhour',
    name: {
      en: 'Lalla Zhour',
      fr: 'Lalla Zhour',
      ar: 'لالة الزهور',
    },
    tagline: {
      en: 'First-floor double room with street and central courtyard windows',
      fr: 'Chambre double au premier étage avec vues sur rue et patio central',
      ar: 'غرفة مزدوجة في الطابق الأول بنوافذ تطل على الشارع والفناء المشترك',
    },
    description: {
      en: 'A double room on the first floor with a stylish private bathroom, one street view window and one internal window leading to the central shared space.',
      fr: 'Une chambre double au premier étage dotée d’une salle de bain privative élégante, d’une fenêtre donnant sur la rue et d’une fenêtre intérieure ouvrant sur l’espace commun central.',
      ar: 'غرفة مزدوجة في الطابق الأول مع حمام خاص أنيق، ونافذة تطل على الشارع وأخرى داخلية مفتوحة على الفضاء المشترك المركزي.',
    },
    capacity: '2 Guests',
    bed: {
      en: '1 Double Bed',
      fr: '1 Lit Double',
      ar: 'سرير مزدوج واحد',
    },
    size: '1st Floor',
    bathroom: {
      en: 'Stylish private en-suite bathroom',
      fr: 'Salle de bain privative élégante',
      ar: 'حمام خاص أنيق',
    },
    pricePerNight: 95,
    currency: '€',
    amenities: [
      {
        en: 'Artisanal Moroccan breakfast included',
        fr: 'Petit-déjeuner marocain artisanal inclus',
        ar: 'إفطار مغربي تقليدي مشمول',
      },
      {
        en: 'Stylish private en-suite bathroom',
        fr: 'Salle de bain privative élégante',
        ar: 'حمام خاص أنيق',
      },
      {
        en: 'One street-view window & one internal courtyard window',
        fr: 'Une fenêtre sur rue & une fenêtre intérieure sur le patio',
        ar: 'نافذة تطل على الشارع ونافذة داخلية نحو الفناء المشترك',
      },
      {
        en: 'High-speed Wi-Fi throughout the house',
        fr: 'Wi-Fi haut débit dans toute la maison',
        ar: 'واي فاي عالي السرعة في أرجاء الدار',
      },
      {
        en: 'Handwoven Moroccan textiles & original artwork',
        fr: 'Textiles marocains tissés main & œuvres originales',
        ar: 'منسوجات مغربية تقليدية ولوحات فنية أصلية',
      },
      {
        en: 'Access to the vinyl lounge & rooftop terrace',
        fr: 'Accès au salon vinyles & à la terrasse rooftop',
        ar: 'ولوج إلى صالون الأسطوانات والسطح البانورامي',
      },
    ],
    image: '/assets/aistudio/1er-etage-chambre-lala-zhour-06_5439cae9.jpg',
    gallery: [
      '/assets/aistudio/1er-etage-chambre-lala-zhour-06_5439cae9.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-zhour-10_43afb520.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-zhour-07_4a1197e2.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-zhour-14_b9b6a37b.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-zhour-20_e3391ac7.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-zhour-18_b83b44f9.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-zhour-02_c0f1cffd.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-zhour-23_98e3177c.jpg',
    ],
  },
  {
    id: 'lalla-fatima',
    name: {
      en: 'Lalla Fatima',
      fr: 'Lalla Fatima',
      ar: 'لالة فاطمة',
    },
    tagline: {
      en: 'Bright first-floor retreat overlooking the quiet medina lane',
      fr: 'Refuge lumineux au premier étage sur une ruelle paisible',
      ar: 'ملاذ مشرق في الطابق الأول يطل على زقاق هادئ في المدينة القديمة',
    },
    description: {
      en: 'A serene first-floor double room dressed in warm lime plaster, natural wood, and carefully collected Moroccan crafts, complete with a stylish private bathroom and calm natural light.',
      fr: 'Une chambre double paisible au premier étage, habillée d’enduit clair, de bois naturel et d’artisanat marocain choisi, avec salle de bain privative élégante et lumière douce.',
      ar: 'غرفة مزدوجة هادئة في الطابق الأول تجمع بين الجدران الجيرية الدافئة والخشب الطبيعي والحرف المغربية المختارة بعناية، مع حمام خاص أنيق وإضاءة طبيعية ناعمة.',
    },
    capacity: '2 Guests',
    bed: {
      en: '1 Double Bed',
      fr: '1 Lit Double',
      ar: 'سرير مزدوج واحد',
    },
    size: '1st Floor',
    bathroom: {
      en: 'Stylish private en-suite bathroom',
      fr: 'Salle de bain privative élégante',
      ar: 'حمام خاص أنيق',
    },
    pricePerNight: 95,
    currency: '€',
    amenities: [
      {
        en: 'Artisanal Moroccan breakfast included',
        fr: 'Petit-déjeuner marocain artisanal inclus',
        ar: 'إفطار مغربي تقليدي مشمول',
      },
      {
        en: 'Stylish private en-suite bathroom',
        fr: 'Salle de bain privative élégante',
        ar: 'حمام خاص أنيق',
      },
      {
        en: 'Natural daylight & calm first-floor setting',
        fr: 'Lumière naturelle & atmosphère calme au 1er étage',
        ar: 'إضاءة طبيعية وأجواء هادئة في الطابق الأول',
      },
      {
        en: 'High-speed Wi-Fi throughout the house',
        fr: 'Wi-Fi haut débit dans toute la maison',
        ar: 'واي فاي عالي السرعة في أرجاء الدار',
      },
      {
        en: 'Handwoven Moroccan textiles & artisanal ceramics',
        fr: 'Textiles marocains tissés main & céramiques artisanales',
        ar: 'منسوجات مغربية تقليدية وخزف يدوي أصيل',
      },
      {
        en: 'Access to the vinyl lounge & rooftop terrace',
        fr: 'Accès au salon vinyles & à la terrasse rooftop',
        ar: 'ولوج إلى صالون الأسطوانات والسطح البانورامي',
      },
    ],
    image: '/assets/aistudio/1er-etage-chambre-lala-fatima-06_93ee7420.jpg',
    gallery: [
      '/assets/aistudio/1er-etage-chambre-lala-fatima-06_93ee7420.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-fatima-08_ffa7c870.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-fatima-13_f884c37c.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-fatima-07_46d8a149.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-fatima-09_92c1fd2e.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-fatima-10_98ab61f5.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-fatima-02_4bccfae2.jpg',
      '/assets/aistudio/1er-etage-chambre-lala-fatima-14_0fff47f9.jpg',
    ],
  },
  {
    id: 'lalla-malika',
    name: {
      en: 'Lalla Malika',
      fr: 'Lalla Malika',
      ar: 'لالة مليكة',
    },
    tagline: {
      en: 'Airy second-floor room just steps beneath the rooftop sky',
      fr: 'Chambre lumineuse au deuxième étage, juste sous le ciel du rooftop',
      ar: 'غرفة رحبة ومشرقة في الطابق الثاني على مقربة من السطح',
    },
    description: {
      en: 'Located on the quiet second floor near the art salon and terrace stairs, Lalla Malika pairs understated Moroccan craftsmanship with relaxed comfort and a private en-suite bathroom.',
      fr: 'Située au calme du deuxième étage près du salon d’art et de l’escalier de la terrasse, Lalla Malika marie artisanat marocain sobre, confort paisible et salle de bain privative.',
      ar: 'تقع غرفة لالة مليكة في الطابق الثاني الهادئ بالقرب من صالون الفن ودرج السطح، وتمزج بين الحرفية المغربية الهادئة والراحة مع حمام خاص.',
    },
    capacity: '2 Guests',
    bed: {
      en: '1 Double Bed',
      fr: '1 Lit Double',
      ar: 'سرير مزدوج واحد',
    },
    size: '2nd Floor',
    bathroom: {
      en: 'Stylish private en-suite bathroom',
      fr: 'Salle de bain privative élégante',
      ar: 'حمام خاص أنيق',
    },
    pricePerNight: 105,
    currency: '€',
    amenities: [
      {
        en: 'Artisanal Moroccan breakfast included',
        fr: 'Petit-déjeuner marocain artisanal inclus',
        ar: 'إفطار مغربي تقليدي مشمول',
      },
      {
        en: 'Stylish private en-suite bathroom',
        fr: 'Salle de bain privative élégante',
        ar: 'حمام خاص أنيق',
      },
      {
        en: 'Steps away from the second-floor art salon & rooftop',
        fr: 'À quelques pas du salon d’art et de la terrasse rooftop',
        ar: 'على بُعد خطوات من صالون الفن وتراس السطح',
      },
      {
        en: 'High-speed Wi-Fi throughout the house',
        fr: 'Wi-Fi haut débit dans toute la maison',
        ar: 'واي فاي عالي السرعة في أرجاء الدار',
      },
      {
        en: 'Handcrafted woodwork & soft natural linens',
        fr: 'Boiseries artisanales & linge naturel doux',
        ar: 'خشب مشغول يدوياً ومفارش طبيعية ناعمة',
      },
      {
        en: 'Quiet elevated floor atmosphere',
        fr: 'Atmosphère paisible en étage élevé',
        ar: 'أجواء هادئة في الطابق العلوي',
      },
    ],
    image: '/assets/aistudio/2eme-etage-chambre-lala-malika-15_9a46965b.jpg',
    gallery: [
      '/assets/aistudio/2eme-etage-chambre-lala-malika-15_9a46965b.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-malika-28_58bd62d2.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-malika-06_b9c62eec.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-malika-13_1271b6eb.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-malika-17_c46ecc22.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-malika-24_7743d341.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-malika-30_33b2d1e6.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-malika-14_e9396cab.jpg',
    ],
  },
  {
    id: 'lalla-rokaya',
    name: {
      en: 'Lalla Rokaya',
      fr: 'Lalla Rokaya',
      ar: 'لالة رقية',
    },
    tagline: {
      en: 'Intimate second-floor sanctuary designed for slow mornings',
      fr: 'Sanctuaire intime au deuxième étage pensé pour les matins doux',
      ar: 'ملاذ حميم في الطابق الثاني صُمّم لصباحات هادئة',
    },
    description: {
      en: 'An intimate double room on the second floor featuring warm textures, thoughtful details, and easy access to the rooftop café for golden-hour views over Taroudant.',
      fr: 'Une chambre double intime au deuxième étage, riche en textures chaleureuses et détails soignés, à deux pas du café rooftop pour admirer le coucher de soleil sur Taroudant.',
      ar: 'غرفة مزدوجة حميمة في الطابق الثاني تزخر بالخامات الدافئة والتفاصيل المنتقاة، مع وصول سهل إلى مقهى السطح للاستمتاع بغروب الشمس فوق تارودانت.',
    },
    capacity: '2 Guests',
    bed: {
      en: '1 Double Bed',
      fr: '1 Lit Double',
      ar: 'سرير مزدوج واحد',
    },
    size: '2nd Floor',
    bathroom: {
      en: 'Stylish private en-suite bathroom',
      fr: 'Salle de bain privative élégante',
      ar: 'حمام خاص أنيق',
    },
    pricePerNight: 105,
    currency: '€',
    amenities: [
      {
        en: 'Artisanal Moroccan breakfast included',
        fr: 'Petit-déjeuner marocain artisanal inclus',
        ar: 'إفطار مغربي تقليدي مشمول',
      },
      {
        en: 'Stylish private en-suite bathroom',
        fr: 'Salle de bain privative élégante',
        ar: 'حمام خاص أنيق',
      },
      {
        en: 'Warm artistic textures & serene lighting',
        fr: 'Textures artistiques chaleureuses & éclairage doux',
        ar: 'خامات فنية دافئة وإضاءة هادئة',
      },
      {
        en: 'High-speed Wi-Fi throughout the house',
        fr: 'Wi-Fi haut débit dans toute la maison',
        ar: 'واي فاي عالي السرعة في أرجاء الدار',
      },
      {
        en: 'Direct access to the second-floor lounge & library',
        fr: 'Accès direct au salon et à la bibliothèque du 2e étage',
        ar: 'ولوج مباشر إلى صالون ومكتبة الطابق الثاني',
      },
      {
        en: 'Moments from the panoramic rooftop terrace',
        fr: 'À quelques instants de la terrasse panoramique',
        ar: 'على مقربة من التراس البانورامي على السطح',
      },
    ],
    image: '/assets/aistudio/2eme-etage-chambre-lala-rokaya-05_b81cdbd8.jpg',
    gallery: [
      '/assets/aistudio/2eme-etage-chambre-lala-rokaya-05_b81cdbd8.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-rokaya-32_303aca41.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-rokaya-23_5e1e54cc.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-rokaya-07_d6a64dd9.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-rokaya-09_98ce945a.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-rokaya-22_2c713c1c.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-rokaya-18_fe70a643.jpg',
      '/assets/aistudio/2eme-etage-chambre-lala-rokaya-24_d9ea1737.jpg',
    ],
  },
];

export const TAROUDANT_TIMELINE: TimelineEvent[] = [
  {
    time: '08:30',
    title: {
      en: 'Breakfast on the Terrace',
      fr: 'Petit-déjeuner sur la Terrasse',
      ar: 'الإفطار على السطح',
    },
    description: {
      en: 'Freshly pressed Souss orange juice, warm msemen, local honey, and espresso as morning light warms the High Atlas.',
      fr: 'Jus d’orange frais du Souss, msemen tiède, miel local et espresso pendant que la lumière réchauffe le Haut Atlas.',
      ar: 'عصير برتقال طازج من سوس، مسمن دافئ، عسل محلي وقهوة إسبريسو بينما يلامس ضوء الصباح قمم الأطلس الكبير.',
    },
    tag: {
      en: 'THE DAR',
      fr: 'LE DAR',
      ar: 'الدار',
    },
  },
  {
    time: '10:30',
    title: {
      en: 'Walk Along the Ramparts',
      fr: 'Balade le Long des Remparts',
      ar: 'نزهة على طول الأسوار',
    },
    description: {
      en: 'Trace the eight kilometers of ancient ochre walls by foot or bicycle, pausing beneath historic scalloped gates and olive shade.',
      fr: 'Longez les huit kilomètres de murailles ocre à pied ou à vélo, entre portes historiques et ombres d’oliviers.',
      ar: 'استكشف ثمانية كيلومترات من الأسوار الطينية العتيقة مشياً أو بالدراجة، بين الأبواب التاريخية وظلال الزيتون.',
    },
    tag: {
      en: 'HERITAGE',
      fr: 'PATRIMOINE',
      ar: 'التراث',
    },
  },
  {
    time: '13:00',
    title: {
      en: 'Unrushed Medina Lunch',
      fr: 'Déjeuner Tranquille en Médina',
      ar: 'غداء هادئ في المدينة القديمة',
    },
    description: {
      en: 'Savor slow-cooked tajines and seasonal salads at a quiet local table tucked away from the main square.',
      fr: 'Savourez un tajine mijoté et des salades de saison à une table locale paisible à l’écart de la place.',
      ar: 'تذوق الطاجين المطبوخ على مهل والسلطات الموسمية في مطعم محلي هادئ بعيداً عن صخب الساحة.',
    },
    tag: {
      en: 'GASTRONOMY',
      fr: 'GASTRONOMIE',
      ar: 'المطبخ',
    },
  },
  {
    time: '16:30',
    title: {
      en: 'Souks & Artisan Workshops',
      fr: 'Souks & Ateliers d’Artisans',
      ar: 'الأسواق وورش الحرفيين',
    },
    description: {
      en: 'Wander the Berber and Arab souks for cedarwood carving, leatherwork, woven baskets, and spices from the Souss valley.',
      fr: 'Parcourez les souks berbère et arabe à la découverte du bois de cèdre, du cuir, de la vannerie et des épices du Souss.',
      ar: 'تجوّل في السوقين الأمازيغي والعربي لاستكشاف نقوش الأرز، والجلود، والسلال المنسوجة، وتوابل وادي سوس.',
    },
    tag: {
      en: 'CRAFT',
      fr: 'ARTISANAT',
      ar: 'الحرف',
    },
  },
  {
    time: '19:00',
    title: {
      en: 'Golden Hour Above the Walls',
      fr: 'Heure Dorée au-dessus des Murs',
      ar: 'الساعة الذهبية فوق الأسوار',
    },
    description: {
      en: 'Return to the rooftop with mint tea as the sky turns amber over terracotta rooftops and silhouettes of palm trees.',
      fr: 'Revenez sur le rooftop avec un thé à la menthe quand le ciel s’embrase au-dessus des toits ocre et des palmiers.',
      ar: 'عُد إلى السطح مع كأس شاي بالنعناع بينما تتلون السماء بالعنبر فوق أسطح المدينة ونخيلها.',
    },
    tag: {
      en: 'SUNSET',
      fr: 'COUCHER DE SOLEIL',
      ar: 'الغروب',
    },
  },
  {
    time: '21:00',
    title: {
      en: 'Vinyl Records & Quiet Evening',
      fr: 'Vinyles & Soirée Paisible',
      ar: 'أسطوانات الفينيل وأمسية هادئة',
    },
    description: {
      en: 'Pick a jazz or soul record in the art salon, read by soft lantern light, and let the calm of the medina settle in.',
      fr: 'Choisissez un vinyle de jazz ou de soul dans le salon d’art, lisez à la lumière douce et savourez le calme de la médina.',
      ar: 'اختر أسطوانة جاز أو سول في صالون الفن، اقرأ تحت ضوء الفانوس الخافت، ودع سكون المدينة يحتضن المساء.',
    },
    tag: {
      en: 'MUSIC & ART',
      fr: 'MUSIQUE & ART',
      ar: 'الموسيقى والفن',
    },
  },
];

export const GUEST_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    guestName: 'Elena & Marc',
    origin: 'Lyon, France',
    rating: 5,
    platform: 'Booking.com',
    date: 'October 2024',
    quote: {
      en: 'Dar Randigaba feels less like a guesthouse and more like staying at an artist friend’s home. Every morning on the rooftop with coffee and views of the ramparts was pure calm.',
      fr: 'Dar Randigaba ressemble moins à une maison d’hôtes qu’à la demeure d’un ami artiste. Chaque matin sur le rooftop face aux remparts était un pur moment de calme.',
      ar: 'دار رانديكابا تبدو أقل كدار ضيافة وأكثر كمنزل صديق فنان. كل صباح على السطح مع القهوة وإطلالة الأسوار كان سكوناً خالصاً.',
    },
  },
  {
    id: 'rev-2',
    guestName: 'Thomas B.',
    origin: 'Berlin, Germany',
    rating: 5,
    platform: 'Google',
    date: 'November 2024',
    quote: {
      en: 'Said’s warmth, the vinyl collection in the salon, and the homemade breakfast made Taroudant the highlight of our entire trip through southern Morocco.',
      fr: 'La chaleur de Said, la collection de vinyles dans le salon et le petit-déjeuner maison ont fait de Taroudant le moment fort de notre voyage dans le sud marocain.',
      ar: 'دفء سعيد، ومجموعة أسطوانات الفينيل في الصالون، والإفطار المنزلي جعلت تارودانت أجمل محطة في رحلتنا عبر جنوب المغرب.',
    },
  },
  {
    id: 'rev-3',
    guestName: 'Nadia K.',
    origin: 'London, UK',
    rating: 5,
    platform: 'Tripadvisor',
    date: 'December 2024',
    quote: {
      en: 'Thoughtful architecture, quiet sunlit rooms, and a genuine sense of hospitality. We came for two nights and immediately wished we had stayed a week.',
      fr: 'Une architecture soignée, des chambres lumineuses et calmes, et une hospitalité sincère. Nous venions pour deux nuits et nous avons regretté de ne pas rester une semaine.',
      ar: 'عمارة مدروسة بعناية، غرف مشرقة وهادئة، وضيافة صادقة. جئنا لليلتين وتمنينا لو أقمنا أسبوعاً كاملاً.',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  // DAR (5)
  {
    id: 'gal-1',
    title: {
      en: 'Facade on Rue Chef Aziz',
      fr: 'Façade sur la Rue Chef Aziz',
      ar: 'واجهة الدار في زنقة الشاف عزيز',
    },
    category: 'dar',
    image: '/assets/aistudio/facade-randigaba-04_62065cf9.jpg',
    caption: {
      en: 'THE DAR · ENTRANCE',
      fr: 'LE DAR · ENTRÉE',
      ar: 'الدار · المدخل',
    },
  },
  {
    id: 'gal-2',
    title: {
      en: 'First-Floor Salon & Reading Nook',
      fr: 'Salon du Premier Étage & Coin Lecture',
      ar: 'صالون الطابق الأول وركن القراءة',
    },
    category: 'dar',
    image: '/assets/aistudio/salon-1er-etage-02_18a36f94.jpg',
    caption: {
      en: 'THE DAR · FIRST FLOOR',
      fr: 'LE DAR · 1ER ÉTAGE',
      ar: 'الدار · الطابق الأول',
    },
  },
  {
    id: 'gal-3',
    title: {
      en: 'The Art Salon & Vinyl Lounge',
      fr: 'Le Salon d’Art & Coin Vinyles',
      ar: 'صالون الفن وركن الأسطوانات',
    },
    category: 'dar',
    image: '/assets/aistudio/salon-1er-etage-08_6bab5be7.jpg',
    caption: {
      en: 'THE DAR · ART SALON',
      fr: 'LE DAR · SALON D’ART',
      ar: 'الدار · صالون الفن',
    },
  },
  {
    id: 'gal-4',
    title: {
      en: 'Second-Floor Library & Mezzanine',
      fr: 'Bibliothèque & Mezzanine du 2e Étage',
      ar: 'مكتبة وصالون الطابق الثاني',
    },
    category: 'dar',
    image: '/assets/aistudio/salon-2eme-etage-13_2a16ed20.jpg',
    caption: {
      en: 'THE DAR · LIBRARY',
      fr: 'LE DAR · BIBLIOTHÈQUE',
      ar: 'الدار · المكتبة',
    },
  },
  {
    id: 'gal-5',
    title: {
      en: 'Ground-Floor Kitchen & Morning Preparation',
      fr: 'Cuisine du Rez-de-Chaussée',
      ar: 'مطبخ الطابق الأرضي',
    },
    category: 'dar',
    image: '/assets/aistudio/rez-de-chaussee-cuisine-09_a660208a.jpg',
    caption: {
      en: 'THE DAR · KITCHEN',
      fr: 'LE DAR · CUISINE',
      ar: 'الدار · المطبخ',
    },
  },
  // ROOMS (4)
  {
    id: 'gal-6',
    title: {
      en: 'Lalla Zhour — First Floor',
      fr: 'Lalla Zhour — Premier Étage',
      ar: 'لالة الزهور — الطابق الأول',
    },
    category: 'rooms',
    image: '/assets/aistudio/1er-etage-chambre-lala-zhour-06_5439cae9.jpg',
    caption: {
      en: 'ROOMS · LALLA ZHOUR',
      fr: 'CHAMBRES · LALLA ZHOUR',
      ar: 'الغرف · لالة الزهور',
    },
  },
  {
    id: 'gal-7',
    title: {
      en: 'Lalla Fatima — First Floor',
      fr: 'Lalla Fatima — Premier Étage',
      ar: 'لالة فاطمة — الطابق الأول',
    },
    category: 'rooms',
    image: '/assets/aistudio/1er-etage-chambre-lala-fatima-06_93ee7420.jpg',
    caption: {
      en: 'ROOMS · LALLA FATIMA',
      fr: 'CHAMBRES · LALLA FATIMA',
      ar: 'الغرف · لالة فاطمة',
    },
  },
  {
    id: 'gal-8',
    title: {
      en: 'Lalla Malika — Second Floor',
      fr: 'Lalla Malika — Deuxième Étage',
      ar: 'لالة مليكة — الطابق الثاني',
    },
    category: 'rooms',
    image: '/assets/aistudio/2eme-etage-chambre-lala-malika-15_9a46965b.jpg',
    caption: {
      en: 'ROOMS · LALLA MALIKA',
      fr: 'CHAMBRES · LALLA MALIKA',
      ar: 'الغرف · لالة مليكة',
    },
  },
  {
    id: 'gal-9',
    title: {
      en: 'Lalla Rokaya — Second Floor',
      fr: 'Lalla Rokaya — Deuxième Étage',
      ar: 'لالة رقية — الطابق الثاني',
    },
    category: 'rooms',
    image: '/assets/aistudio/2eme-etage-chambre-lala-rokaya-05_b81cdbd8.jpg',
    caption: {
      en: 'ROOMS · LALLA ROKAYA',
      fr: 'CHAMBRES · LALLA ROKAYA',
      ar: 'الغرف · لالة رقية',
    },
  },
  // ROOFTOP (2)
  {
    id: 'gal-10',
    title: {
      en: 'Morning Light on the Rooftop Terrace',
      fr: 'Lumière du Matin sur la Terrasse',
      ar: 'ضوء الصباح على تراس السطح',
    },
    category: 'rooftop',
    image: '/assets/aistudio/la-terrasse-10_2f3c1030.jpg',
    caption: {
      en: 'ROOFTOP · TERRACE',
      fr: 'ROOFTOP · TERRASSE',
      ar: 'السطح · التراس',
    },
  },
  {
    id: 'gal-11',
    title: {
      en: 'Open Skies Over the Medina',
      fr: 'Ciel Ouvert sur la Médina',
      ar: 'سماء مفتوحة فوق المدينة القديمة',
    },
    category: 'rooftop',
    image: '/assets/aistudio/la-terrasse-47_77800a8f.jpg',
    caption: {
      en: 'ROOFTOP · PANORAMA',
      fr: 'ROOFTOP · PANORAMA',
      ar: 'السطح · إطلالة بانورامية',
    },
  },
  // BREAKFAST (2)
  {
    id: 'gal-12',
    title: {
      en: 'Espresso Bar on the Terrace',
      fr: 'Coin Espresso sur la Terrasse',
      ar: 'ركن الإسبريسو على التراس',
    },
    category: 'breakfast',
    image: '/assets/aistudio/la-terrasse-22_2e4fef13.jpg',
    caption: {
      en: 'BREAKFAST · COFFEE RITUAL',
      fr: 'PETIT-DÉJ · RITUEL CAFÉ',
      ar: 'الإفطار · طقس القهوة',
    },
  },
  {
    id: 'gal-13',
    title: {
      en: 'Slow Morning Table at Dar Randigaba',
      fr: 'Table du Matin à Dar Randigaba',
      ar: 'مائدة الصباح في دار رانديكابا',
    },
    category: 'breakfast',
    image: '/assets/aistudio/breakfast-at-dar-randigaba_cfed91f4.jpg',
    caption: {
      en: 'BREAKFAST · HOMEMADE',
      fr: 'PETIT-DÉJ · FAIT MAISON',
      ar: 'الإفطار · محلي وطازج',
    },
  },
  // DETAILS (3)
  {
    id: 'gal-14',
    title: {
      en: 'Ceramic & Wood Details in the Kitchen',
      fr: 'Céramique & Bois dans la Cuisine',
      ar: 'تفاصيل الخزف والخشب في المطبخ',
    },
    category: 'details',
    image: '/assets/aistudio/rez-de-chaussee-cuisine-21_aab06bfa.jpg',
    caption: {
      en: 'DETAILS · MATERIALS',
      fr: 'DÉTAILS · MATIÈRES',
      ar: 'التفاصيل · الخامات',
    },
  },
  {
    id: 'gal-15',
    title: {
      en: 'Upper Salon Paintings & Textiles',
      fr: 'Toiles & Textiles du Salon Haut',
      ar: 'لوحات ومنسوجات الصالون العلوي',
    },
    category: 'details',
    image: '/assets/aistudio/salon-2eme-etage-02_3acd19d8.jpg',
    caption: {
      en: 'DETAILS · ARTWORK',
      fr: 'DÉTAILS · ŒUVRES',
      ar: 'التفاصيل · الأعمال الفنية',
    },
  },
  // TAROUDANT (4)
  {
    id: 'gal-16',
    title: {
      en: 'Saadian Ramparts & Historic Gate',
      fr: 'Remparts Saadiens & Porte Historique',
      ar: 'الأسوار السعدية والباب التاريخي',
    },
    category: 'taroudant',
    image: '/assets/aistudio/20240311_145805-01-01_07dfb0e1.jpeg',
    caption: {
      en: 'TAROUDANT · RAMPARTS',
      fr: 'TAROUDANT · REMPARTS',
      ar: 'تارودانت · الأسوار',
    },
  },
  {
    id: 'gal-17',
    title: {
      en: 'High Atlas Horizon Beyond the Palms',
      fr: 'Horizon du Haut Atlas derrière les Palmiers',
      ar: 'أفق الأطلس الكبير خلف النخيل',
    },
    category: 'taroudant',
    image: '/assets/aistudio/20241222_160204_cd5f6853.jpg',
    caption: {
      en: 'TAROUDANT · HIGH ATLAS',
      fr: 'TAROUDANT · HAUT ATLAS',
      ar: 'تارودانت · الأطلس الكبير',
    },
  },
  {
    id: 'gal-18',
    title: {
      en: 'Scalloped Arch & Weathered Cedar Gate',
      fr: 'Arc Polylobé & Porte en Cèdre Patinée',
      ar: 'القوس المغربي وباب الأرز العتيق',
    },
    category: 'taroudant',
    image: '/assets/aistudio/20240311_145810-01_d0b13751.jpeg',
    caption: {
      en: 'TAROUDANT · MEDINA ARCH',
      fr: 'TAROUDANT · ARCHE',
      ar: 'تارودانت · قوس المدينة',
    },
  },
  {
    id: 'gal-19',
    title: {
      en: 'Dusk Along the Ochre Walls',
      fr: 'Crépuscule le Long des Murailles Ocre',
      ar: 'غروب الشمس بمحاذات الأسوار الطينية',
    },
    category: 'taroudant',
    image: '/assets/aistudio/20230417_190018-01_e2c65e02.jpeg',
    caption: {
      en: 'TAROUDANT · GOLDEN HOUR',
      fr: 'TAROUDANT · HEURE DORÉE',
      ar: 'تارودانت · الساعة الذهبية',
    },
  },
  {
    id: 'gal-20',
    title: {
      en: 'Ornate Lantern Against Adobe Battlements',
      fr: 'Lanterne Ancienne sur les Créneaux d’Ocre',
      ar: 'فانوس تقليدي مزخرف أمام شرفات السور الطيني',
    },
    category: 'details',
    image: '/assets/aistudio/20240311_145823-01_9c741271.jpeg',
    caption: {
      en: 'DETAILS · OCHRE & SKY',
      fr: 'DÉTAILS · OCRE & AZUR',
      ar: 'التفاصيل · المغرة والسماء',
    },
  },
];
