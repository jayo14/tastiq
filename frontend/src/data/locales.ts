export type CountryCode = 'NG' | 'CH' | 'UK' | 'DE';

export interface LocalizedMeal {
  id: string;
  name: string;
  restaurant: string;
  cuisine: string;
  image: string;
  rating: number;
  match: number;
  tags: string[];
  price: string;
  deliveryTime: string;
  description: string;
  whyItMatches: string;
}

export interface LocaleData {
  country: {
    code: CountryCode;
    name: string;
    flag: string;
    currencySymbol: string;
  };
  nav: {
    tasteDiscovery: string;
    howItWorks: string;
    aiAgent: string;
    groupDining: string;
    forPartners: string;
    aiQuiz: string;
    getApp: string;
    selectCountry: string;
  };
  hero: {
    greetings: { text: string; lang: string }[];
    headlinePre: string;
    headlineHighlight: string;
    subhead: string;
    searchPlaceholder: string;
    matchButton: string;
    popularLabel: string;
    promoBadge: string;
    promoCode: string;
    deviceHeader: {
      profileActive: string;
      matchBadge: string;
      whyTitle: string;
      orderCta: string;
    };
  };
  stats: {
    profiles: { value: string; label: string };
    accuracy: { value: string; label: string };
    delivery: { value: string; label: string };
    satisfaction: { value: string; label: string };
    ticker: string[];
  };
  explore: {
    badge: string;
    title: string;
    subhead: string;
    coverageNotice: string;
    categories: { id: string; label: string; count: string }[];
    meals: LocalizedMeal[];
    orderBtn: string;
    reserveBtn: string;
    priceLabel: string;
  };
  howItWorks: {
    badge: string;
    title: string;
    subhead: string;
    steps: {
      num: string;
      badge: string;
      title: string;
      description: string;
      previewTitle: string;
      previewStatus: string;
      tags: string[];
    }[];
  };
  aiAssistant: {
    badge: string;
    title: string;
    subhead: string;
    assistantTitle: string;
    assistantTag: string;
    listeningText: string;
    trySampleLabel: string;
    prompts: { prompt: string; label: string }[];
    evaluatingText: string;
    matchFoundLabel: string;
    whyLabel: string;
    inputPlaceholder: string;
  };
  groupDining: {
    badge: string;
    title: string;
    p1: string;
    p2: string;
    points: { title: string; desc: string }[];
    sessionLabel: string;
    sessionTitle: string;
    inviteButton: string;
    harmonyLabel: string;
    harmonyStatus: string;
  };
  partners: {
    badge: string;
    title: string;
    subhead: string;
    seller: {
      tag: string;
      title: string;
      desc: string;
      alertTitle: string;
      alertSub: string;
      riderStatus: string;
      bankAlert: string;
      b1Title: string;
      b1Desc: string;
      b2Title: string;
      b2Desc: string;
      b3Title: string;
      b3Desc: string;
      cta: string;
    };
    rider: {
      tag: string;
      title: string;
      desc: string;
      walletTitle: string;
      tripsText: string;
      nextDrop: string;
      guarantee: string;
      b1Title: string;
      b1Desc: string;
      b2Title: string;
      b2Desc: string;
      b3Title: string;
      b3Desc: string;
      cta: string;
    };
    helpText: string;
  };
  promoBanner: {
    badge: string;
    titlePre: string;
    titleHighlight: string;
    titlePost: string;
    subhead: string;
    buttonCopy: string;
    buttonCopied: string;
  };
  faq: {
    badge: string;
    title: string;
    subhead: string;
    items: { q: string; a: string }[];
  };
  appDownload: {
    badge: string;
    titlePre: string;
    titleHighlight: string;
    subhead: string;
    appStore: string;
    googlePlay: string;
    ratingText: string;
    freeOnboarding: string;
    scanTitle: string;
    scanSubtitle: string;
    matchGuarantee: string;
  };
  footer: {
    tagline: string;
    popularCuisinesTitle: string;
    cuisines: string[];
    coverageTitle: string;
    cities: string[];
    rights: string;
  };
}

export const LOCALES: Record<CountryCode, LocaleData> = {
  // ──────────────────────────────────────────────────────────────────────────
  // 🇳🇬 NIGERIA (English + Local cultural nuance)
  // ──────────────────────────────────────────────────────────────────────────
  NG: {
    country: {
      code: 'NG',
      name: 'Nigeria',
      flag: '🇳🇬',
      currencySymbol: '₦',
    },
    nav: {
      tasteDiscovery: 'Taste Discovery',
      howItWorks: 'How It Works',
      aiAgent: 'AI Taste Agent',
      groupDining: 'Group Dining',
      forPartners: 'For Partners',
      aiQuiz: 'AI Food Quiz',
      getApp: 'Get App',
      selectCountry: 'Select Country',
    },
    hero: {
      greetings: [
        { text: 'Wetin you dey crave today?', lang: 'Pidgin' },
        { text: 'Ṣé o ti jẹun lónìí?', lang: 'Yorùbá' },
        { text: 'Ị riela nri taa?', lang: 'Igbo' },
        { text: 'Kun ci abinci yau?', lang: 'Hausa' },
        { text: 'What are you craving today?', lang: 'English' },
      ],
      headlinePre: 'Food that',
      headlineHighlight: 'feels like you.',
      subhead:
        'No more scrolling through 300 identical menus. Tastiq analyzes your unique flavor DNA to recommend meals with transparent Taste Match Scores, group dining harmony, and rapid 24-minute delivery in Nigeria.',
      searchPlaceholder: 'What are you craving? (e.g. smoky jollof, suya bowl...)',
      matchButton: 'Match Me',
      popularLabel: 'Popular:',
      promoBadge: '₦1,500 OFF',
      promoCode: 'TASTIQFIRST',
      deviceHeader: {
        profileActive: 'Taste Profile Active',
        matchBadge: '98% Match',
        whyTitle: 'Why this matches you',
        orderCta: 'Order Now • ₦4,800',
      },
    },
    stats: {
      profiles: { value: '45,000+', label: 'Personal taste profiles learned' },
      accuracy: { value: '98.4%', label: 'Taste match accuracy rating' },
      delivery: { value: '24 mins', label: 'Average doorstep delivery' },
      satisfaction: { value: '4.9 ★', label: 'App store satisfaction rating' },
      ticker: [
        'Smoky Firewood Jollof',
        'Beef Suya Power Bowl',
        'Crispy Peppered Asun',
        'Truffle Pasta',
        'Miso Salmon Bowl',
        'Artisan Smash Burgers',
      ],
    },
    explore: {
      badge: 'LIVE TASTE-FIT DISCOVERY',
      title: 'Explore your personal match.',
      subhead:
        'Every dish is evaluated against your preferred flavor spectrum. Click any dish to inspect its transparent AI reasoning and nutritional fit.',
      coverageNotice: 'Showing curated kitchens in Lagos & Abuja',
      categories: [
        { id: 'all', label: 'Top Taste Matches', count: '140+ meals' },
        { id: 'smoky', label: 'Smoky & Bold', count: '42 meals' },
        { id: 'comfort', label: 'Comfort Classics', count: '56 meals' },
        { id: 'protein', label: 'High Protein', count: '38 meals' },
        { id: 'umami', label: 'Silky Umami', count: '29 meals' },
      ],
      meals: [
        {
          id: 'smoky-jollof',
          name: 'Smoky Party Jollof & Grilled Chicken',
          restaurant: 'Lagos Kitchen',
          cuisine: 'Nigerian Comfort',
          image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85',
          rating: 4.8,
          match: 98,
          tags: ['Smoky', 'Firewood', 'Sweet Plantain'],
          price: '₦4,800',
          deliveryTime: '22 min',
          description: 'Firewood-smoked long-grain jollof rice, charred grilled chicken, and golden plantain.',
          whyItMatches: 'Your profile favors wood-fired savory depth with a bold pepper kick.',
        },
        {
          id: 'suya-bowl',
          name: 'Charred Beef Suya Power Bowl',
          restaurant: 'Grill Theory',
          cuisine: 'Modern Afro-Fusion',
          image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',
          rating: 4.7,
          match: 94,
          tags: ['High protein', 'Bold', 'Yaji Pepper'],
          price: '₦5,500',
          deliveryTime: '25 min',
          description: 'Tender flank steak tossed in yaji pepper, roasted coconut grains, fresh greens.',
          whyItMatches: 'Delivers 44g protein with the roasted peanut-chilli profile you repeatedly order.',
        },
        {
          id: 'asun-chops',
          name: 'Smoked Asun Peppered Goat Chops',
          restaurant: 'Boli & Chill',
          cuisine: 'Street Food Elevated',
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85',
          rating: 4.8,
          match: 96,
          tags: ['Spicy', 'Smoky', 'Habanero'],
          price: '₦6,200',
          deliveryTime: '24 min',
          description: 'Tender goat meat slow-charred over open coals with habanero and red onions.',
          whyItMatches: 'Aligns with your top spicy preference index and weekend indulgence frequency.',
        },
      ],
      orderBtn: 'Order',
      reserveBtn: 'Reserve',
      priceLabel: 'Price',
    },
    howItWorks: {
      badge: 'HOW IT WORKS',
      title: 'Craving to first bite in 3 easy steps.',
      subhead: 'No more endless menu scrolling. Tastiq finds the food you love in seconds.',
      steps: [
        {
          num: 'Step 01',
          badge: '01',
          title: 'Pick What You Like',
          description: 'Tell us your favorite flavors (smoky, spicy, sweet) and any diet rules. Done in under 30 seconds.',
          previewTitle: 'FLAVOR PROFILE',
          previewStatus: 'Active',
          tags: ['🔥 Smoky', '🌶️ Spicy', '🥜 Nut-Free'],
        },
        {
          num: 'Step 02',
          badge: '02',
          title: 'See Your Match Score',
          description: 'Every dish is ranked with an exact score (e.g. 98% Match) so you never order food you regret.',
          previewTitle: 'TASTIQ MATCH ENGINE',
          previewStatus: '98% FIT',
          tags: ['Smoky Firewood Jollof', '₦4,800'],
        },
        {
          num: 'Step 03',
          badge: '03',
          title: 'Eat in 24 Minutes',
          description: 'Get hot food delivered in an average of 24 minutes, or reserve a table with zero stress.',
          previewTitle: 'LIVE COURIER TRACKING',
          previewStatus: '22 Mins Left',
          tags: ['Lagos Kitchen VI', 'Tamper-sealed', 'Your Gate'],
        },
      ],
    },
    aiAssistant: {
      badge: 'TASTIQ AI & VOICE AGENT',
      title: 'Just say what you’re craving.',
      subhead: 'Talk or type like you would to an intimate personal chef. Tastiq AI translates complex cravings into instant matches.',
      assistantTitle: 'Tastiq Taste Intelligence',
      assistantTag: 'v2.4 Neural Match',
      listeningText: 'Listening for cravings',
      trySampleLabel: 'Try tapping a sample craving:',
      prompts: [
        { prompt: 'Craving firewood jollof with spicy grilled suya', label: 'Smoky Feast' },
        { prompt: 'High protein bowl under ₦6,000 within 20 mins', label: 'Quick Protein' },
      ],
      evaluatingText: 'Evaluating nearby kitchens against your Taste Profile...',
      matchFoundLabel: 'Best Taste Match Found',
      whyLabel: 'Why Tastiq picked this:',
      inputPlaceholder: 'Or type your craving (e.g. peppered asun, suya bowl...)',
    },
    groupDining: {
      badge: 'GROUP DINING HARMONY',
      title: 'Zero arguments in the group chat.',
      p1: 'Planning lunch for friends or coworkers with different tastes usually means 40 minutes of back-and-forth arguing.',
      p2: 'Tastiq blends everyone’s Taste Profiles into a single Table Harmony Score, filtering communal allergens and surfacing spots where everyone is happy.',
      points: [
        { title: 'Instant Taste Blending', desc: 'Finds mutual flavor overlaps with zero vetoes.' },
        { title: 'Strict Allergen Shield', desc: 'Guarantees cross-contamination protocols.' },
        { title: 'Bill Splitting & Booking', desc: 'Lock down table reservations effortlessly.' },
      ],
      sessionLabel: 'Live Session',
      sessionTitle: 'Friday Office Lunch Club',
      inviteButton: 'Invite Link',
      harmonyLabel: 'Blended Table Harmony',
      harmonyStatus: '95% Group Consensus',
    },
    partners: {
      badge: 'MAKE MONEY WITH TASTIQ',
      title: 'Work with us. Make steady income.',
      subhead: 'Cook delicious meals or deliver with your bike. Simple, honest weekly payouts.',
      seller: {
        tag: 'For Restaurants & Cooks',
        title: 'Sell Your Food',
        desc: "You cook great food. We put your meals on people's phones, send polite riders to pick it up, and send your money straight to your bank.",
        alertTitle: 'NEW ORDER RECEIVED',
        alertSub: 'Auto-Dispatched',
        riderStatus: 'Rider arriving in 3 mins • Pack Hot ✓',
        bankAlert: 'Weekly Bank Alert: ₦184,500 Sent ✓',
        b1Title: 'Weekly Bank Alert:',
        b1Desc: 'Your food sales sent directly to your Nigerian bank.',
        b2Title: 'We Bring The Riders:',
        b2Desc: 'Riders pick up food hot from your kitchen door.',
        b3Title: '100% Free Signup:',
        b3Desc: 'No registration fee, no monthly subscription charge.',
        cta: 'Start Selling Food',
      },
      rider: {
        tag: 'For Dispatch Riders',
        title: 'Ride & Earn Money',
        desc: 'Have a motorcycle? Earn good cash delivering food in Lagos and Abuja. Choose your own hours and get paid every single week.',
        walletTitle: 'RIDER WALLET • TODAY',
        tripsText: '11 Trips Completed — ₦28,500 Earned',
        nextDrop: 'Next: Lagos Kitchen VI (0.4 km)',
        guarantee: 'Free Gear & Box • Weekly Payout ✓',
        b1Title: 'Fast Weekly Payout:',
        b1Desc: 'Steady income sent straight to your bank account.',
        b2Title: 'Free Delivery Box & Gear:',
        b2Desc: 'Free helmet, reflective jacket, and hot food bag.',
        b3Title: 'Work on Your Own Time:',
        b3Desc: 'Ride full-time or whenever you are free to earn.',
        cta: 'Register as a Rider',
      },
      helpText: 'Free to join • No hidden fees • Need quick help? WhatsApp us at +234 800 TASTIQ',
    },
    promoBanner: {
      badge: 'LIMITED WELCOME OFFER',
      titlePre: 'Get',
      titleHighlight: '₦1,500 OFF',
      titlePost: 'your first taste match',
      subhead: 'Experience personalized food discovery with zero regrets. Use this voucher code at checkout on the mobile app.',
      buttonCopy: 'Copy Code',
      buttonCopied: 'Copied!',
    },
    faq: {
      badge: 'FREQUENTLY ASKED QUESTIONS',
      title: 'Got questions? We’ve got answers.',
      subhead: 'Everything you need to know about Tastiq’s personalized taste engine.',
      items: [
        {
          q: 'How does Tastiq learn what I like?',
          a: 'During a 30-second onboarding quiz, Tastiq learns your preferred flavor profiles, dietary restrictions, and spice tolerance. It continuously refines your Taste Profile as you order.',
        },
        {
          q: 'What does the Match Score mean?',
          a: 'Every dish is scored 0–100% against your personal profile. A 98% Match means flavor notes, textures, and ingredients align directly with what you love.',
        },
        {
          q: 'How fast is delivery?',
          a: 'In Lagos and Abuja, average delivery takes 24 minutes from kitchen fire to your gate.',
        },
      ],
    },
    appDownload: {
      badge: 'EXPERIENCE TASTIQ ON MOBILE',
      titlePre: 'Eat food that feels like you.',
      titleHighlight: 'Every single day.',
      subhead: 'Download the iOS or Android app to unlock your personal Taste Profile, AI voice ordering, and live 24-minute delivery.',
      appStore: 'Apple App Store',
      googlePlay: 'Google Play',
      ratingText: '4.9/5 Rating (12,000+ reviews)',
      freeOnboarding: 'Free taste onboarding',
      scanTitle: 'Scan to install',
      scanSubtitle: 'iOS & Android supported',
      matchGuarantee: '98% Match Guarantee',
    },
    footer: {
      tagline: 'Food that feels like you.',
      popularCuisinesTitle: 'Popular Cuisines in Nigeria',
      cuisines: ['Smoky Jollof', 'Beef Suya Bowls', 'Peppered Asun', 'Egusi & Pounded Yam', 'Gourmet Burgers'],
      coverageTitle: 'Coverage Cities',
      cities: ['Victoria Island', 'Lekki Phase 1', 'Ikoyi', 'Ikeja GRA', 'Wuse 2, Abuja', 'Maitama, Abuja'],
      rights: '© 2026 Tastiq Technologies Ltd. All rights reserved.',
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 🇨🇭 SWITZERLAND (French / Suisse Romande & National)
  // ──────────────────────────────────────────────────────────────────────────
  CH: {
    country: {
      code: 'CH',
      name: 'Switzerland',
      flag: '🇨🇭',
      currencySymbol: 'CHF',
    },
    nav: {
      tasteDiscovery: 'Découverte Gustative',
      howItWorks: 'Comment ça marche',
      aiAgent: 'Agent IA Culinaire',
      groupDining: 'Repas de Groupe',
      forPartners: 'Partenaires',
      aiQuiz: 'Quiz Goût IA',
      getApp: 'L’Application',
      selectCountry: 'Choisir le pays',
    },
    hero: {
      greetings: [
        { text: 'Qu’avez-vous envie de savourer aujourd’hui ?', lang: 'Français' },
        { text: 'Was gluschtet dich hüt?', lang: 'Schweizerdeutsch' },
        { text: 'Cosa desideri gustare oggi?', lang: 'Italiano' },
        { text: 'What are you craving today?', lang: 'English' },
      ],
      headlinePre: 'Une cuisine qui',
      headlineHighlight: 'vous ressemble.',
      subhead:
        'Fini les menus interminables. Tastiq analyse votre profil gustatif unique pour vous recommander des plats avec un score de compatibilité transparent et une livraison rapide en 24 minutes en Suisse.',
      searchPlaceholder: 'Que voulez-vous déguster ? (ex. tagliatelles truffe, burger artisanal...)',
      matchButton: 'Trouver',
      popularLabel: 'Populaire :',
      promoBadge: 'CHF 15 OFFERTS',
      promoCode: 'SWISSTASTIQ',
      deviceHeader: {
        profileActive: 'Profil Gustatif Actif',
        matchBadge: '98% Match',
        whyTitle: 'Pourquoi ce plat vous correspond',
        orderCta: 'Commander • CHF 28.50',
      },
    },
    stats: {
      profiles: { value: '28’000+', label: 'Profils gustatifs personnalisés' },
      accuracy: { value: '98.7%', label: 'Précision de correspondance des saveurs' },
      delivery: { value: '24 min', label: 'Délai moyen de livraison' },
      satisfaction: { value: '4.9 ★', label: 'Satisfaction sur l’App Store' },
      ticker: [
        'Tagliatelles aux truffes',
        'Fondue moitié-moitié artisanale',
        'Bowl Saumon Miso caramélisé',
        'Burger d’alpage suisse',
        'Filets de perche du Léman',
      ],
    },
    explore: {
      badge: 'DÉCOUVERTE EN DIRECT',
      title: 'Explorez vos plats sur mesure.',
      subhead:
        'Chaque assiette est évaluée selon vos préférences de saveurs et de textures. Cliquez sur un plat pour découvrir l’explication de notre IA.',
      coverageNotice: 'Cuisines partenaires à Genève, Lausanne, Zürich & Bâle',
      categories: [
        { id: 'all', label: 'Meilleurs Matches', count: '120+ plats' },
        { id: 'comfort', label: 'Classiques Gourmands', count: '45 plats' },
        { id: 'umami', label: 'Umami & Délicatesse', count: '38 plats' },
        { id: 'protein', label: 'Riche en Protéines', count: '28 plats' },
      ],
      meals: [
        {
          id: 'truffle-pasta',
          name: 'Tagliatelles aux Truffes & Champignons des Bois',
          restaurant: 'Trattoria del Lago',
          cuisine: 'Italien Moderne',
          image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=85',
          rating: 4.9,
          match: 98,
          tags: ['Crémeux', 'Truffe Noire', 'Végétarien'],
          price: 'CHF 28.50',
          deliveryTime: '22 min',
          description: 'Pâtes fraîches roulées à la main, beurre de truffe noire d’hiver et parmesan affiné 24 mois.',
          whyItMatches: 'Correspond parfaitement à votre goût pour les textures soyeuses et les arômes boisés.',
        },
        {
          id: 'swiss-burger',
          name: 'Burger d’Alpage au Gruyère AOP',
          restaurant: 'Le Chalet Urbain',
          cuisine: 'Bistronomie Suisse',
          image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
          rating: 4.8,
          match: 95,
          tags: ['Bœuf Suisse', 'Gruyère AOP', 'Brioche'],
          price: 'CHF 26.00',
          deliveryTime: '20 min',
          description: 'Bœuf suisse maturé, oignons caramélisés au cidre, Gruyère d’alpage fondu et pain brioché.',
          whyItMatches: 'Note d’intensité salée et umami alignée avec votre profil confort du vendredi soir.',
        },
        {
          id: 'salmon-bowl',
          name: 'Bowl Saumon Sauvage Miso & Nori',
          restaurant: 'Kōri Atelier',
          cuisine: 'Japonais Contemporain',
          image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85',
          rating: 4.9,
          match: 93,
          tags: ['Oméga-3', 'Léger', 'Umami'],
          price: 'CHF 29.00',
          deliveryTime: '24 min',
          description: 'Saumon mariné au miso caramélisé, riz à sushi, avocat frais, edamame et sésame grillé.',
          whyItMatches: 'Parfait pour vos dîners équilibrés sans compromis sur la richesse gustative.',
        },
      ],
      orderBtn: 'Commander',
      reserveBtn: 'Réserver',
      priceLabel: 'Prix',
    },
    howItWorks: {
      badge: 'COMMENT ÇA MARCHE',
      title: 'De votre envie à la première bouchée en 3 étapes.',
      subhead: 'Fini les doutes. Tastiq trouve instantanément ce que vous aimez vraiment.',
      steps: [
        {
          num: 'Étape 01',
          badge: '01',
          title: 'Définissez vos goûts',
          description: 'Indiquez vos saveurs favorites (boisé, épicé, umami, doux) et vos régimes. Prêt en 30 secondes.',
          previewTitle: 'PROFIL GUSTATIF',
          previewStatus: 'Actif',
          tags: ['🧀 Umami', '🍄 Truffe', '🌱 Sans Gluten'],
        },
        {
          num: 'Étape 02',
          badge: '02',
          title: 'Découvrez votre Score Match',
          description: 'Chaque plat affiche un pourcentage exact (ex. 98% Match) pour ne plus jamais être déçu.',
          previewTitle: 'MOTEUR TASTIQ SUISSE',
          previewStatus: '98% COMPATIBLE',
          tags: ['Tagliatelles aux truffes', 'CHF 28.50'],
        },
        {
          num: 'Étape 03',
          badge: '03',
          title: 'Dégustez en 24 minutes',
          description: 'Livraison express et scellée à votre porte, ou réservation instantanée dans les meilleurs restaurants.',
          previewTitle: 'SUIVI LIVRAISON EN DIRECT',
          previewStatus: '22 min restantes',
          tags: ['Cuisine Genève', 'Thermoscellé', 'Votre porte'],
        },
      ],
    },
    aiAssistant: {
      badge: 'AGENT VOCAL & IA TASTIQ',
      title: 'Exprimez simplement vos envies.',
      subhead: 'Parlez ou écrivez comme à votre chef personnel. Tastiq traduit vos envies en plats parfaits.',
      assistantTitle: 'Intelligence Gustative Tastiq',
      assistantTag: 'v2.4 Neural Match',
      listeningText: 'À l’écoute de vos envies',
      trySampleLabel: 'Exemples de requêtes rapides :',
      prompts: [
        { prompt: 'Envie de pâtes soyeuses à la truffe pour deux sous CHF 60', label: 'Soirée Romantique' },
        { prompt: 'Plat sain riche en protéines prêt en 20 minutes', label: 'Énergie Express' },
      ],
      evaluatingText: 'Analyse des cuisines partenaires selon votre profil...',
      matchFoundLabel: 'Meilleur accord trouvé',
      whyLabel: 'Pourquoi Tastiq a sélectionné ce plat :',
      inputPlaceholder: 'Ou tapez votre envie (ex. risotto morilles, burger suisse...)',
    },
    groupDining: {
      badge: 'HARMONIE REPAS DE GROUPE',
      title: 'Zéro débat dans le groupe WhatsApp.',
      p1: 'Choisir où manger entre amis ou collègues avec des régimes différents prend souvent 40 minutes de négociations.',
      p2: 'Tastiq fusionne les profils de chacun en un Score d’Harmonie unique, écartant les allergènes et trouvant l’endroit idéal pour tous.',
      points: [
        { title: 'Fusion Instantanée des Goûts', desc: 'Identifie les préférences communes sans compromis frustrant.' },
        { title: 'Bouclier Allergènes Garanti', desc: 'Respect strict des intolérances alimentaires de chaque invité.' },
        { title: 'Partage de Note & Réservation', desc: 'Réservez la table et divisez l’addition sans stress.' },
      ],
      sessionLabel: 'Session Active',
      sessionTitle: 'Déjeuner d’équipe Vendredi',
      inviteButton: 'Lien d’invitation',
      harmonyLabel: 'Harmonie de la table',
      harmonyStatus: '96% d’accord unanime',
    },
    partners: {
      badge: 'GAGNER DE L’ARGENT AVEC TASTIQ',
      title: 'Collaborez avec nous. Développez vos revenus.',
      subhead: 'Que vous soyez restaurateur ou coursier, générez des revenus réguliers chaque semaine.',
      seller: {
        tag: 'Pour Restaurants & Chefs',
        title: 'Vendez vos créations',
        desc: 'Vous préparez une cuisine d’exception. Nous vous apportons des clients ciblés et gérons l’intégralité des coursiers.',
        alertTitle: 'NOUVELLE COMMANDE REÇUE',
        alertSub: 'Auto-Assignée',
        riderStatus: 'Coursier sur place dans 3 min • Emballage soigné ✓',
        bankAlert: 'Virement hebdomadaire : CHF 1’850 versé ✓',
        b1Title: 'Paiement Bancaire Hebdomadaire :',
        b1Desc: 'Vos recettes versées chaque semaine directement sur votre compte suisse.',
        b2Title: 'Logistique Coursiers Gérée :',
        b2Desc: 'Des coursiers professionnels équipés de sacs isothermes haut de gamme.',
        b3Title: 'Inscription 100% Gratuite :',
        b3Desc: 'Aucun frais d’activation ni abonnement mensuel.',
        cta: 'Devenir Restaurant Partenaire',
      },
      rider: {
        tag: 'Pour Coursiers & Livreurs',
        title: 'Roulez & Gagnez',
        desc: 'Vous possédez un scooter ou un vélo électrique ? Générez d’excellents revenus à Genève, Lausanne ou Zürich à votre rythme.',
        walletTitle: 'PORTEFEUILLE COURSIER • AUJOURD’HUI',
        tripsText: '10 courses effectuées — CHF 240 gagnés',
        nextDrop: 'Prochaine : Brasserie des Halles (0.5 km)',
        guarantee: 'Équipement Pro Fourni • Paiement Hebdo ✓',
        b1Title: 'Paiement Ponctuel :',
        b1Desc: 'Revenus fiables versés chaque semaine sur votre compte bancaire.',
        b2Title: 'Équipement Pro Offert :',
        b2Desc: 'Casque, veste haute visibilité et sac thermique de haute qualité.',
        b3Title: 'Liberté d’Horaires Totale :',
        b3Desc: 'Roulez à temps plein ou seulement quelques heures selon vos envies.',
        cta: 'Devenir Coursier Tastiq',
      },
      helpText: 'Inscription gratuite • Sans engagement • Assistance suisse : +41 22 500 TASTIQ',
    },
    promoBanner: {
      badge: 'OFFRE DE BIENVENUE',
      titlePre: 'Recevez',
      titleHighlight: 'CHF 15 OFFERTS',
      titlePost: 'sur votre premier match',
      subhead: 'Découvrez une alimentation sur mesure sans jamais être déçu. Utilisez ce code sur l’application mobile.',
      buttonCopy: 'Copier le code',
      buttonCopied: 'Copié !',
    },
    faq: {
      badge: 'QUESTIONS FRÉQUENTES',
      title: 'Des questions ? Nous avons les réponses.',
      subhead: 'Tout ce que vous devez savoir sur le moteur de goût personnalisé Tastiq en Suisse.',
      items: [
        {
          q: 'Comment Tastiq comprend-il mes préférences ?',
          a: 'Grâce à un quiz rapide de 30 secondes, Tastiq enregistre vos équilibres gustatifs, intolérances et habitudes culinaires, puis affine votre profil à chaque dégustation.',
        },
        {
          q: 'Que signifie le Score Match ?',
          a: 'Chaque plat est noté de 0 à 100% selon vos affinités. Un score de 98% indique un accord quasi-parfait d’ingrédients et de textures.',
        },
        {
          q: 'Quelle est la rapidité de livraison ?',
          a: 'En moyenne 24 minutes entre la préparation en cuisine et la remise en main propre à votre porte.',
        },
      ],
    },
    appDownload: {
      badge: 'TASTIQ SUR MOBILE',
      titlePre: 'Une cuisine qui vous ressemble.',
      titleHighlight: 'Chaque jour.',
      subhead: 'Téléchargez l’application iOS ou Android pour débloquer votre profil de goût, les commandes vocales et le suivi en 24 minutes.',
      appStore: 'Apple App Store',
      googlePlay: 'Google Play',
      ratingText: 'Note 4.9/5 (12’000+ avis)',
      freeOnboarding: 'Configuration gratuite',
      scanTitle: 'Scannez pour installer',
      scanSubtitle: 'Disponible sur iOS & Android',
      matchGuarantee: 'Garantie de correspondance 98%',
    },
    footer: {
      tagline: 'Une cuisine qui vous ressemble.',
      popularCuisinesTitle: 'Cuisines Populaires en Suisse',
      cuisines: ['Pâtes aux truffes', 'Burgers d’alpage', 'Fondue & Terroir', 'Bowls Saumon Miso', 'Bistronomie locale'],
      coverageTitle: 'Villes Desservies',
      cities: ['Genève', 'Lausanne', 'Zürich', 'Bâle', 'Berne', 'Fribourg'],
      rights: '© 2026 Tastiq Technologies Suisse SA. Tous droits réservés.',
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 🇩🇪 GERMANY (Standard Deutsch)
  // ──────────────────────────────────────────────────────────────────────────
  DE: {
    country: {
      code: 'DE',
      name: 'Germany',
      flag: '🇩🇪',
      currencySymbol: '€',
    },
    nav: {
      tasteDiscovery: 'Geschmacksmatch',
      howItWorks: 'So funktioniert’s',
      aiAgent: 'KI-Geschmacksassistent',
      groupDining: 'Gemeinsam Essen',
      forPartners: 'Für Partner',
      aiQuiz: 'Geschmacks-Quiz',
      getApp: 'App laden',
      selectCountry: 'Land auswählen',
    },
    hero: {
      greetings: [
        { text: 'Worauf hast du heute Hunger?', lang: 'Deutsch' },
        { text: 'What are you craving today?', lang: 'English' },
      ],
      headlinePre: 'Essen, das',
      headlineHighlight: 'zu dir passt.',
      subhead:
        'Schluss mit endlosen Menüs. Tastiq analysiert deine persönliche Geschmacks-DNA und empfiehlt Gerichte mit transparentem Match-Score und blitzschneller 24-Minuten-Lieferung in Deutschland.',
      searchPlaceholder: 'Worauf hast du Lust? (z.B. Trüffelpasta, Smash Burger, Lachs-Bowl...)',
      matchButton: 'Finden',
      popularLabel: 'Beliebt:',
      promoBadge: '15 € RABATT',
      promoCode: 'DEUTSCHTASTIQ',
      deviceHeader: {
        profileActive: 'Geschmacksprofil aktiv',
        matchBadge: '98% Match',
        whyTitle: 'Warum dieses Gericht zu dir passt',
        orderCta: 'Jetzt bestellen • 14,50 €',
      },
    },
    stats: {
      profiles: { value: '62.000+', label: 'Personalisierte Geschmacksprofile' },
      accuracy: { value: '98,5%', label: 'Geschmacksgenauigkeit' },
      delivery: { value: '24 Min.', label: 'Durchschnittliche Lieferzeit' },
      satisfaction: { value: '4,9 ★', label: 'App-Store-Bewertung' },
      ticker: [
        'Trüffel-Tagliatelle',
        'Knuspriges Kalbsschnitzel',
        'Miso-Lachs-Bowl',
        'Gourmet Smash Burger',
        'Neapolitanische Holzofenpizza',
      ],
    },
    explore: {
      badge: 'LIVE-GESCHMACKSMATCH',
      title: 'Entdecke dein perfektes Match.',
      subhead:
        'Jedes Gericht wird nach deinem persönlichen Geschmacksprofil bewertet. Klicke auf ein Gericht, um die transparente KI-Erklärung zu sehen.',
      coverageNotice: 'Ausgewählte Küchen in Berlin, München, Hamburg & Köln',
      categories: [
        { id: 'all', label: 'Top-Matches', count: '150+ Gerichte' },
        { id: 'comfort', label: 'Klassiker', count: '48 Gerichte' },
        { id: 'umami', label: 'Umami & Fein', count: '32 Gerichte' },
        { id: 'protein', label: 'High Protein', count: '36 Gerichte' },
      ],
      meals: [
        {
          id: 'truffle-tagliatelle',
          name: 'Trüffel & Waldpilz Tagliatelle',
          restaurant: 'Casa Nostra',
          cuisine: 'Moderne italienische Küche',
          image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=85',
          rating: 4.9,
          match: 98,
          tags: ['Cremig', 'Schwarzer Trüffel', 'Vegetarisch'],
          price: '16,50 €',
          deliveryTime: '22 Min.',
          description: 'Frische handgemachte Eiernudeln in Trüffelbutter mit gerösteten Waldpilzen und gereiftem Parmesan.',
          whyItMatches: 'Passt perfekt zu deiner Vorliebe für samtige Saucen und erdige Aromen.',
        },
        {
          id: 'smash-burger',
          name: 'Dry-Aged Double Smash Burger',
          restaurant: 'Patty & Co.',
          cuisine: 'Artisan Burger',
          image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
          rating: 4.8,
          match: 94,
          tags: ['Knusprige Kruste', 'Cheddar', 'Brioche'],
          price: '13,90 €',
          deliveryTime: '20 Min.',
          description: 'Zwei saftige Rindfleisch-Patties, gereifter Cheddar, karamellisierte Zwiebeln und Haussauce.',
          whyItMatches: 'Starke herzhafte Noten, abgestimmt auf dein Freitag-Abend-Komfortprofil.',
        },
        {
          id: 'miso-salmon',
          name: 'Karamellisierte Miso-Lachs-Bowl',
          restaurant: 'Kōri Kitchen',
          cuisine: 'Japanisch Modern',
          image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85',
          rating: 4.9,
          match: 92,
          tags: ['Umami', 'Leicht', 'Omega-3'],
          price: '17,80 €',
          deliveryTime: '25 Min.',
          description: 'Miso-glasierter Lachs auf Sushireis mit gedämpftem Sesam-Bok-Choy und Nori-Streifen.',
          whyItMatches: 'Optimal für bekömmliche, nährstoffreiche Abendessen mit intensiver Umami-Note.',
        },
      ],
      orderBtn: 'Bestellen',
      reserveBtn: 'Reservieren',
      priceLabel: 'Preis',
    },
    howItWorks: {
      badge: 'SO FUNKTIONIERT ES',
      title: 'Vom Heißhunger zum ersten Bissen in 3 Schritten.',
      subhead: 'Kein langes Suchen mehr. Tastiq findet sekundenschnell das Essen, das du wirklich liebst.',
      steps: [
        {
          num: 'Schritt 01',
          badge: '01',
          title: 'Geschmack angeben',
          description: 'Wähle deine Lieblingsaromen (würzig, rauchig, umami, mild) und Ernährungsregeln. Fertig in 30 Sek.',
          previewTitle: 'GESCHMACKSPROFIL',
          previewStatus: 'Aktiv',
          tags: ['🍄 Umami', '🌶️ Würzig', '🌱 Vegan-Option'],
        },
        {
          num: 'Schritt 02',
          badge: '02',
          title: 'Match-Score prüfen',
          description: 'Jedes Gericht erhält einen Prozentwert (z.B. 98% Match), damit du nie wieder das Falsche bestellst.',
          previewTitle: 'TASTIQ MATCH-ENGINE',
          previewStatus: '98% PASSEND',
          tags: ['Trüffel-Tagliatelle', '16,50 €'],
        },
        {
          num: 'Schritt 03',
          badge: '03',
          title: 'In 24 Minuten genießen',
          description: 'Heiß und frisch geliefert in durchschnittlich 24 Minuten oder Tischreservierung ohne Wartezeit.',
          previewTitle: 'ECHTZEIT-LIEFERVERFOLGUNG',
          previewStatus: '22 Min. verbleibend',
          tags: ['Küche Berlin-Mitte', 'Versiegelt', 'Deine Tür'],
        },
      ],
    },
    aiAssistant: {
      badge: 'TASTIQ KI- & SPRACHASSISTENT',
      title: 'Sag einfach, worauf du Lust hast.',
      subhead: 'Sprich oder schreibe wie mit deinem persönlichen Küchenchef. Unsere KI findet sofort den besten Match.',
      assistantTitle: 'Tastiq Geschmacks-Intelligenz',
      assistantTag: 'v2.4 Neural Match',
      listeningText: 'Hört auf deine Wünsche',
      trySampleLabel: 'Beispiele zum Antippen:',
      prompts: [
        { prompt: 'Lust auf cremige Pasta mit Pilzen unter 20 €', label: 'Pasta-Abend' },
        { prompt: 'High Protein Lunch frisch und leicht in 20 Minuten', label: 'Protein-Power' },
      ],
      evaluatingText: 'Gleiche Küchen mit deinem Geschmacksprofil ab...',
      matchFoundLabel: 'Bester Treffer gefunden',
      whyLabel: 'Warum Tastiq dies empfiehlt:',
      inputPlaceholder: 'Oder Wunsch eingeben (z.B. knuspriges Schnitzel, Ramen...)',
    },
    groupDining: {
      badge: 'GEMEINSAM ESSEN OHNE STREIT',
      title: 'Keine Endlos-Diskussionen im Gruppenchat mehr.',
      p1: 'Ein gemeinsames Essen für Freunde oder Kollegen mit verschiedenen Ernährungsformen zu planen, dauert oft 40 Minuten.',
      p2: 'Tastiq kombiniert alle Geschmacksprofile zu einem Gesamtharmonie-Score, schließt Allergene aus und findet das beste Lokal für alle.',
      points: [
        { title: 'Automatische Profilfusion', desc: 'Findet gemeinsame Geschmacksüberschneidungen sofort.' },
        { title: 'Zuverlässiger Allergie-Schutz', desc: 'Garantiert sichere Optionen für jede Unverträglichkeit.' },
        { title: 'Getrennte Rechnung & Buchung', desc: 'Tisch reservieren und bequem getrennt abrechnen.' },
      ],
      sessionLabel: 'Aktive Session',
      sessionTitle: 'Freitag Büro-Lunchrunde',
      inviteButton: 'Einladungslink',
      harmonyLabel: 'Gruppen-Harmonie',
      harmonyStatus: '95% Konsens',
    },
    partners: {
      badge: 'GELD VERDIENEN MIT TASTIQ',
      title: 'Werde Partner. Steigere deine Einnahmen.',
      subhead: 'Egal ob Restaurant, Imbiss oder Lieferkurier – profitiere von transparenten, wöchentlichen Auszahlungen.',
      seller: {
        tag: 'Für Restaurants & Köche',
        title: 'Verkaufe dein Essen',
        desc: 'Du kochst hervorragendes Essen. Wir bringen dir passende Gäste und übernehmen die gesamte Kurier-Logistik.',
        alertTitle: 'NEUE BESTELLUNG ERHALTEN',
        alertSub: 'Auto-Zugewiesen',
        riderStatus: 'Fahrer in 3 Min. vor Ort • Heiß einpacken ✓',
        bankAlert: 'Wöchentliche Auszahlung: 1.840 € überwiesen ✓',
        b1Title: 'Wöchentliche Bankauszahlung:',
        b1Desc: 'Alle Einnahmen verlässlich jede Woche direkt auf dein deutsches Bankkonto.',
        b2Title: 'Wir stellen die Kuriere:',
        b2Desc: 'Ausgestattete Fahrer holen die Speisen heiß bei dir ab.',
        b3Title: '100% Kostenlose Registrierung:',
        b3Desc: 'Keine Aufnahmegebühr, keine monatliche Grundgebühr.',
        cta: 'Als Restaurant starten',
      },
      rider: {
        tag: 'Für Lieferkuriere',
        title: 'Fahre & Verdiene Geld',
        desc: 'Besitzt du ein Fahrrad, E-Bike oder Motorrad? Verdiene verlässliches Geld in Berlin, München oder Hamburg bei freier Zeiteinteilung.',
        walletTitle: 'KURIER-WALLET • HEUTE',
        tripsText: '11 Fahrten abgeschlossen — 145 € verdient',
        nextDrop: 'Nächste Abholung: Trattoria Mitte (0,4 km)',
        guarantee: 'Gratis-Ausrüstung • Wöchentliche Auszahlung ✓',
        b1Title: 'Pünktliche Auszahlung:',
        b1Desc: 'Jede Woche festes Geld direkt auf dein Bankkonto.',
        b2Title: 'Kostenlose Thermo-Ausrüstung:',
        b2Desc: 'Gratis Helm, Sicherheitsweste und Thermobox.',
        b3Title: 'Deine eigene Arbeitszeit:',
        b3Desc: 'Fahre in Vollzeit oder wann immer du Zeit hast.',
        cta: 'Als Kurier registrieren',
      },
      helpText: 'Kostenlos anmelden • Keine versteckten Kosten • Schnelle Hilfe: +49 30 800 TASTIQ',
    },
    promoBanner: {
      badge: 'WILLKOMMENS-ANGEBOT',
      titlePre: 'Sichere dir',
      titleHighlight: '15 € RABATT',
      titlePost: 'auf dein erstes Geschmacksmatch',
      subhead: 'Erlebe personalisierte Kulinarik ohne Enttäuschungen. Gib diesen Gutscheincode in der App ein.',
      buttonCopy: 'Code kopieren',
      buttonCopied: 'Kopiert!',
    },
    faq: {
      badge: 'HÄUFIG GESTELLTE FRAGEN',
      title: 'Fragen? Wir haben die Antworten.',
      subhead: 'Alles, was du über Tastiqs personalisierte Geschmacks-Engine in Deutschland wissen musst.',
      items: [
        {
          q: 'Wie lernt Tastiq meinen Geschmack?',
          a: 'In einem 30-Sekunden-Quiz erfasst Tastiq deine bevorzugten Aromen, Ernährungsregeln und Vorlieben und passt dein Profil bei jeder Bestellung an.',
        },
        {
          q: 'Was bedeutet der Match-Score?',
          a: 'Jedes Gericht wird von 0 bis 100% bewertet. 98% Match bedeutet, dass Gewürze, Zubereitung und Zutaten exakt deinen Vorlieben entsprechen.',
        },
        {
          q: 'Wie schnell erfolgt die Lieferung?',
          a: 'In deutschen Großstädten wie Berlin oder München dauert die Lieferung durchschnittlich 24 Minuten ab Küchenzubereitung.',
        },
      ],
    },
    appDownload: {
      badge: 'TASTIQ MOBIL ERLEBEN',
      titlePre: 'Essen, das zu dir passt.',
      titleHighlight: 'Jeden einzelnen Tag.',
      subhead: 'Lade die iOS- oder Android-App herunter, um dein Geschmacksprofil, Sprachbestellung und 24-Minuten-Lieferung freizuschalten.',
      appStore: 'Apple App Store',
      googlePlay: 'Google Play',
      ratingText: '4,9/5 Bewertung (12.000+ Reviews)',
      freeOnboarding: 'Kostenloses Geschmacksprofil',
      scanTitle: 'Zum Installieren scannen',
      scanSubtitle: 'Für iOS & Android verfügbar',
      matchGuarantee: '98% Passend-Garantie',
    },
    footer: {
      tagline: 'Essen, das zu dir passt.',
      popularCuisinesTitle: 'Beliebte Küchen in Deutschland',
      cuisines: ['Trüffel-Tagliatelle', 'Artisan Smash Burger', 'Miso-Bowls & Sushi', 'Kalbsschnitzel', 'Neapolitanische Pizza'],
      coverageTitle: 'Verfügbare Städte',
      cities: ['Berlin-Mitte', 'München-Schwabing', 'Hamburg-Altona', 'Köln-Belgisches Viertel', 'Frankfurt am Main'],
      rights: '© 2026 Tastiq Technologies Deutschland GmbH. Alle Rechte vorbehalten.',
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 🇬🇧 UNITED KINGDOM (British English)
  // ──────────────────────────────────────────────────────────────────────────
  UK: {
    country: {
      code: 'UK',
      name: 'United Kingdom',
      flag: '🇬🇧',
      currencySymbol: '£',
    },
    nav: {
      tasteDiscovery: 'Taste Discovery',
      howItWorks: 'How It Works',
      aiAgent: 'AI Taste Agent',
      groupDining: 'Group Dining',
      forPartners: 'For Partners',
      aiQuiz: 'AI Flavour Quiz',
      getApp: 'Get App',
      selectCountry: 'Select Country',
    },
    hero: {
      greetings: [
        { text: 'What are you fancying today?', lang: 'British English' },
        { text: 'Fancy a proper good meal?', lang: 'UK' },
        { text: 'What are you craving today?', lang: 'English' },
      ],
      headlinePre: 'Food that',
      headlineHighlight: 'feels like you.',
      subhead:
        'No more scrolling through hundreds of identical takeaway menus. Tastiq decodes your unique flavour DNA to recommend dishes with transparent Taste Match Scores and rapid 24-minute delivery across the UK.',
      searchPlaceholder: 'What are you fancying? (e.g. truffle pasta, smash burger, charred salmon...)',
      matchButton: 'Match Me',
      popularLabel: 'Popular:',
      promoBadge: '£15 OFF',
      promoCode: 'UKTASTIQ',
      deviceHeader: {
        profileActive: 'Flavour Profile Active',
        matchBadge: '98% Match',
        whyTitle: 'Why this matches you',
        orderCta: 'Order Now • £14.50',
      },
    },
    stats: {
      profiles: { value: '54,000+', label: 'Personal flavour profiles mapped' },
      accuracy: { value: '98.6%', label: 'Flavour match accuracy score' },
      delivery: { value: '24 mins', label: 'Average doorstep delivery time' },
      satisfaction: { value: '4.9 ★', label: 'App Store satisfaction rating' },
      ticker: [
        'Black Truffle Tagliatelle',
        'Dry-Aged Smash Burger',
        'Charred Miso Salmon Bowl',
        'Neapolitan Sourdough Pizza',
        'Slow-Roasted Feasts',
      ],
    },
    explore: {
      badge: 'LIVE TASTE-FIT DISCOVERY',
      title: 'Explore your personal match.',
      subhead:
        'Every dish is curated against your individual flavour spectrum. Click any meal to inspect its transparent culinary reasoning and nutritional profile.',
      coverageNotice: 'Showing artisan kitchens across London, Manchester & Birmingham',
      categories: [
        { id: 'all', label: 'Top Flavour Matches', count: '135+ dishes' },
        { id: 'comfort', label: 'Comfort Classics', count: '52 dishes' },
        { id: 'umami', label: 'Silky Umami', count: '34 dishes' },
        { id: 'protein', label: 'High Protein', count: '39 dishes' },
      ],
      meals: [
        {
          id: 'truffle-tagliatelle',
          name: 'Hand-Rolled Black Truffle Tagliatelle',
          restaurant: 'Casa Nostra Soho',
          cuisine: 'Contemporary Italian',
          image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=85',
          rating: 4.9,
          match: 98,
          tags: ['Silky', 'Black Truffle', 'Vegetarian'],
          price: '£15.80',
          deliveryTime: '22 min',
          description: 'Handmade egg ribbons tossed in rich winter truffle butter, roasted wild mushrooms, 24-month parmesan.',
          whyItMatches: 'Aligns with your preference for velvety textures and aromatic parmesan.',
        },
        {
          id: 'smash-burger',
          name: 'Dry-Aged Double Smash Burger',
          restaurant: 'Patty & Co. Shoreditch',
          cuisine: 'Gourmet Burgers',
          image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
          rating: 4.8,
          match: 95,
          tags: ['Crispy Edges', 'Aged Cheddar', 'Brioche'],
          price: '£12.50',
          deliveryTime: '20 min',
          description: 'Two grass-fed British beef smashed patties, smoked bacon jam, Montgomery cheddar on toasted brioche.',
          whyItMatches: 'High savoury notes with smoky undertones matching your comfort filter.',
        },
        {
          id: 'salmon-bowl',
          name: 'Charred Miso Glazed Salmon Bowl',
          restaurant: 'Kōri Kitchen Fitzrovia',
          cuisine: 'Modern Japanese',
          image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85',
          rating: 4.9,
          match: 93,
          tags: ['Umami', 'Clean Eating', 'Omega-3'],
          price: '£16.20',
          deliveryTime: '25 min',
          description: 'Scottish salmon fillet glazed in sweet dark miso over seasoned sushi rice with sesame greens.',
          whyItMatches: 'Perfect match for clean, umami-rich evening dining that keeps you energised.',
        },
      ],
      orderBtn: 'Order',
      reserveBtn: 'Reserve',
      priceLabel: 'Price',
    },
    howItWorks: {
      badge: 'HOW IT WORKS',
      title: 'From craving to first bite in 3 easy steps.',
      subhead: 'No more dinner indecision. Tastiq finds the food you genuinely love in seconds.',
      steps: [
        {
          num: 'Step 01',
          badge: '01',
          title: 'Pick What You Fancy',
          description: 'Tell us your favourite flavours (smoky, spicy, sweet) and any dietary rules. Sorted in under 30 seconds.',
          previewTitle: 'FLAVOUR PROFILE',
          previewStatus: 'Active',
          tags: ['🍄 Umami', '🔥 Charred', '🥜 Nut-Free'],
        },
        {
          num: 'Step 02',
          badge: '02',
          title: 'Check Your Match Score',
          description: 'Every dish receives an exact percentage score (e.g. 98% Match) so you never regret a takeaway again.',
          previewTitle: 'TASTIQ MATCH ENGINE',
          previewStatus: '98% FIT',
          tags: ['Black Truffle Tagliatelle', '£15.80'],
        },
        {
          num: 'Step 03',
          badge: '03',
          title: 'Tuck In within 24 Mins',
          description: 'Arrives piping hot in an average of 24 minutes, or book an instant table reservation with zero hassle.',
          previewTitle: 'LIVE COURIER TRACKING',
          previewStatus: '22 Mins Remaining',
          tags: ['Soho Kitchen', 'Tamper-sealed', 'Your Door'],
        },
      ],
    },
    aiAssistant: {
      badge: 'TASTIQ AI & VOICE AGENT',
      title: 'Just say what you’re fancying.',
      subhead: 'Speak or type as you would to your personal chef. Tastiq AI decodes your exact cravings into instant recommendations.',
      assistantTitle: 'Tastiq Flavour Intelligence',
      assistantTag: 'v2.4 Neural Match',
      listeningText: 'Listening for cravings',
      trySampleLabel: 'Try tapping a sample craving:',
      prompts: [
        { prompt: 'Silky pasta date night under £35 for two', label: 'Date Night Pasta' },
        { prompt: 'High protein dinner with low sodium and no nuts', label: 'Clean Eating' },
      ],
      evaluatingText: 'Matching local artisan kitchens against your Flavour Profile...',
      matchFoundLabel: 'Best Flavour Match Found',
      whyLabel: 'Why Tastiq picked this:',
      inputPlaceholder: 'Or type what you fancy (e.g. smash burger, truffle pasta...)',
    },
    groupDining: {
      badge: 'GROUP DINING HARMONY',
      title: 'No more arguments in the group chat.',
      p1: 'Organising dinner for friends or colleagues with differing dietary preferences usually means 40 minutes of debates.',
      p2: 'Tastiq blends everyone’s Flavour Profiles into a single Table Harmony Score, filtering out communal allergens so everyone leaves delighted.',
      points: [
        { title: 'Instant Flavour Blending', desc: 'Identifies mutual culinary sweet spots without frustrating compromises.' },
        { title: 'Strict Allergen Shield', desc: 'Guaranteed cross-contamination checks for every dietary requirement.' },
        { title: 'Seamless Bill Splitting & Booking', desc: 'Secure reservations and split tabs cleanly with one link.' },
      ],
      sessionLabel: 'Live Session',
      sessionTitle: 'Friday Team Lunch',
      inviteButton: 'Invite Link',
      harmonyLabel: 'Table Harmony Score',
      harmonyStatus: '96% Group Consensus',
    },
    partners: {
      badge: 'EARN WITH TASTIQ',
      title: 'Partner with us. Grow your business.',
      subhead: 'Whether you run an independent restaurant or ride a courier bike, enjoy transparent weekly payouts.',
      seller: {
        tag: 'For Restaurants & Kitchens',
        title: 'Sell Your Food',
        desc: 'You cook sublime food. We connect you directly with diners seeking your exact flavour style and handle all courier deliveries.',
        alertTitle: 'NEW ORDER RECEIVED',
        alertSub: 'Auto-Dispatched',
        riderStatus: 'Courier arriving in 3 mins • Packed Hot ✓',
        bankAlert: 'Weekly Bank Payout: £1,650 Paid ✓',
        b1Title: 'Weekly Bank Payout:',
        b1Desc: 'All sales paid straight to your UK bank account every week.',
        b2Title: 'We Provide Dedicated Riders:',
        b2Desc: 'Trained couriers pick up orders hot with insulated boxes.',
        b3Title: '100% Free Registration:',
        b3Desc: 'No upfront fee, no ongoing subscription charges.',
        cta: 'Start Selling Food',
      },
      rider: {
        tag: 'For Dispatch Couriers',
        title: 'Ride & Earn Good Money',
        desc: 'Own a bicycle, e-bike or motorbike? Earn steady money delivering food in London, Manchester or Birmingham on your own terms.',
        walletTitle: 'COURIER WALLET • TODAY',
        tripsText: '12 Drops Completed — £160 Earned',
        nextDrop: 'Next Drop: Soho Kitchen (0.3 mi)',
        guarantee: 'Free Kit & Insulated Bag • Weekly Payout ✓',
        b1Title: 'Reliable Weekly Payout:',
        b1Desc: 'Steady earnings paid directly to your bank account.',
        b2Title: 'Free Kit & Delivery Box:',
        b2Desc: 'Free branded helmet, high-vis jacket, and thermal bag.',
        b3Title: 'Work on Your Own Schedule:',
        b3Desc: 'Ride full-time or whenever you have spare hours.',
        cta: 'Register as a Courier',
      },
      helpText: 'Free to join • No hidden fees • UK support team: +44 20 800 TASTIQ',
    },
    promoBanner: {
      badge: 'WELCOME OFFER',
      titlePre: 'Claim',
      titleHighlight: '£15 OFF',
      titlePost: 'your first flavour match',
      subhead: 'Experience personalised food discovery with zero regrets. Use this voucher code at checkout on our mobile app.',
      buttonCopy: 'Copy Voucher Code',
      buttonCopied: 'Copied!',
    },
    faq: {
      badge: 'FREQUENTLY ASKED QUESTIONS',
      title: 'Got questions? We have answers.',
      subhead: 'Everything you need to know about Tastiq’s taste intelligence in the United Kingdom.',
      items: [
        {
          q: 'How does Tastiq learn my tastes?',
          a: 'Through a 30-second onboarding quiz, Tastiq learns your core flavour affinities, dietary boundaries, and spice preferences, updating continuously with every order.',
        },
        {
          q: 'What does the Match Score indicate?',
          a: 'Every dish is rated 0–100% against your profile. A 98% Match indicates ingredients, cooking styles, and seasonings match what you love.',
        },
        {
          q: 'How prompt is delivery?',
          a: 'Across London and major UK cities, average delivery time is 24 minutes from kitchen stove to your door.',
        },
      ],
    },
    appDownload: {
      badge: 'EXPERIENCE TASTIQ ON MOBILE',
      titlePre: 'Food that feels like you.',
      titleHighlight: 'Every single day.',
      subhead: 'Download our iOS or Android app to unlock your personal Flavour Profile, AI voice orders, and live 24-minute delivery.',
      appStore: 'Apple App Store',
      googlePlay: 'Google Play',
      ratingText: '4.9/5 Rating (12,000+ reviews)',
      freeOnboarding: 'Free flavour profile setup',
      scanTitle: 'Scan to download',
      scanSubtitle: 'Available on iOS & Android',
      matchGuarantee: '98% Match Guarantee',
    },
    footer: {
      tagline: 'Food that feels like you.',
      popularCuisinesTitle: 'Popular Cuisines in the UK',
      cuisines: ['Black Truffle Tagliatelle', 'Dry-Aged Smash Burgers', 'Miso Salmon Bowls', 'Wood-Fired Sourdough Pizza'],
      coverageTitle: 'Coverage Cities',
      cities: ['Central London (Soho & Shoreditch)', 'Manchester (Northern Quarter)', 'Birmingham', 'Edinburgh', 'Bristol'],
      rights: '© 2026 Tastiq Technologies UK Ltd. All rights reserved.',
    },
  },
};
