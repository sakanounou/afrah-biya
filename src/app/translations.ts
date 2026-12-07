export type Language = "en" | "fr" | "tn";

type Translation = {
  pageTitle: string;
  navigation: {
    home: string;
    label: string;
    howItWorks: string;
    forBusinesses: string;
    discover: string;
    chooseLanguage: string;
    languageNames: Record<Language, string>;
  };
  hero: {
    eyebrow: string;
    headingBefore: string;
    headingEmphasis: string;
    description: string;
    howItWorks: string;
    forBusinesses: string;
    note: string;
  };
  loyalty: {
    previewLabel: string;
    shopDescription: string;
    kicker: string;
    heading: string;
    instruction: string;
    stampsLabel: string;
    coffees: string;
    remaining: string;
    progressLabel: string;
    reward: string;
    rewardHint: string;
    caption: string;
  };
  highlights: {
    label: string;
    eyebrow: string;
    account: string;
    rewards: string;
    businesses: string;
  };
  how: {
    eyebrow: string;
    heading: string;
    description: string;
    steps: { title: string; description: string }[];
  };
  businesses: {
    eyebrow: string;
    heading: string;
    description: string;
    link: string;
    features: { title: string; description: string }[];
  };
  footer: {
    tagline: string;
    note: string;
  };
};

export const translations: Record<Language, Translation> = {
  en: {
    pageTitle: "afrah-biya — Every visit deserves a warm welcome",
    navigation: {
      home: "afrah-biya home",
      label: "Main navigation",
      howItWorks: "How it works",
      forBusinesses: "For businesses",
      discover: "Discover the idea",
      chooseLanguage: "Choose language",
      languageNames: { en: "English", fr: "French", tn: "Tunisian" },
    },
    hero: {
      eyebrow: "A little more warmth in every visit",
      headingBefore: "Make every visit",
      headingEmphasis: "feel like a welcome.",
      description:
        "afrah-biya helps local businesses turn everyday visits into lasting connections—with simple, personal rewards for the people who come back.",
      howItWorks: "See how it works",
      forBusinesses: "For local businesses",
      note: "Rooted in Tunisian hospitality",
    },
    loyalty: {
      previewLabel: "Illustration of a coffee loyalty card",
      shopDescription: "Your neighborhood coffee stop",
      kicker: "YOUR LOYALTY CARD",
      heading: "A little treat is closer.",
      instruction: "Collect a stamp with each confirmed coffee.",
      stampsLabel: "Four of five stamps collected",
      coffees: "4 of 5 coffees",
      remaining: "1 to go",
      progressLabel: "Loyalty progress: four out of five coffees",
      reward: "Your next one is on us",
      rewardHint: "One more coffee to unlock your reward",
      caption: "One account. A card for every favorite.",
    },
    highlights: {
      label: "Platform highlights",
      eyebrow: "GOOD THINGS, MADE SIMPLE",
      account: "One account",
      rewards: "Independent rewards",
      businesses: "Local businesses",
    },
    how: {
      eyebrow: "A thoughtful little loop",
      heading: "More than a stamp card.",
      description:
        "The best loyalty feels less like a transaction and more like being remembered.",
      steps: [
        {
          title: "Find a favorite",
          description:
            "Discover a participating local business and its own loyalty program.",
        },
        {
          title: "Scan and collect",
          description:
            "Scan the shop's QR code to open its page and access your loyalty card.",
        },
        {
          title: "Enjoy a little extra",
          description:
            "Once the shop confirms your purchase, your stamp brings you closer to a reward.",
        },
      ],
    },
    businesses: {
      eyebrow: "For the places you love",
      heading: "Your regulars are worth celebrating.",
      description:
        "Each café gets its own branded page, reached through its QR code. Customers use one Afrah-Biya account across cafés, while stamps and rewards stay separate for each café.",
      link: "See the customer experience",
      features: [
        {
          title: "Your brand, your welcome",
          description: "A page that looks and feels like your café.",
        },
        {
          title: "Your rewards, your rules",
          description: "An independent loyalty program for your business.",
        },
        {
          title: "One shared community",
          description: "One account customers can use across cafés.",
        },
      ],
    },
    footer: {
      tagline: "Every visit deserves a warm welcome.",
      note: "Made with hospitality in mind.",
    },
  },
  fr: {
    pageTitle: "afrah-biya — Chaque visite mérite un accueil chaleureux",
    navigation: {
      home: "Accueil afrah-biya",
      label: "Navigation principale",
      howItWorks: "Comment ça marche",
      forBusinesses: "Pour les commerces",
      discover: "Découvrir le concept",
      chooseLanguage: "Choisir la langue",
      languageNames: { en: "Anglais", fr: "Français", tn: "Tunisien" },
    },
    hero: {
      eyebrow: "Un peu plus de chaleur à chaque visite",
      headingBefore: "Que chaque visite",
      headingEmphasis: "soit un accueil chaleureux.",
      description:
        "afrah-biya aide les commerces locaux à créer des liens durables avec leurs clients grâce à des récompenses simples et personnalisées.",
      howItWorks: "Voir comment ça marche",
      forBusinesses: "Pour les commerces locaux",
      note: "Inspiré par l’hospitalité tunisienne",
    },
    loyalty: {
      previewLabel: "Aperçu d’une carte de fidélité pour café",
      shopDescription: "Votre café de quartier",
      kicker: "VOTRE CARTE DE FIDÉLITÉ",
      heading: "Une petite attention approche.",
      instruction: "Cumulez un tampon après chaque café confirmé.",
      stampsLabel: "Quatre tampons sur cinq cumulés",
      coffees: "4 cafés sur 5",
      remaining: "Plus qu’un",
      progressLabel: "Progression : quatre cafés sur cinq",
      reward: "Le prochain est offert",
      rewardHint: "Encore un café pour débloquer votre récompense",
      caption: "Un compte. Une carte pour chaque adresse préférée.",
    },
    highlights: {
      label: "Les points forts de la plateforme",
      eyebrow: "LES BONNES CHOSES, EN TOUTE SIMPLICITÉ",
      account: "Un seul compte",
      rewards: "Des récompenses indépendantes",
      businesses: "Des commerces locaux",
    },
    how: {
      eyebrow: "Un parcours simple et chaleureux",
      heading: "Bien plus qu’une carte à tampons.",
      description:
        "La fidélité, c’est moins une transaction que le plaisir d’être reconnu.",
      steps: [
        {
          title: "Choisissez une adresse",
          description:
            "Découvrez un commerce participant et son programme de fidélité.",
        },
        {
          title: "Scannez et cumulez",
          description:
            "Scannez le QR code du café pour accéder à sa page et à votre carte.",
        },
        {
          title: "Profitez d’une attention",
          description:
            "Après confirmation de votre achat par le café, votre tampon vous rapproche d’une récompense.",
        },
      ],
    },
    businesses: {
      eyebrow: "Pour les lieux qu’on aime",
      heading: "Vos habitués méritent d’être célébrés.",
      description:
        "Chaque café dispose de sa propre page à son image, accessible via son QR code. Les clients utilisent un seul compte Afrah-Biya dans plusieurs cafés, tandis que les tampons et les récompenses restent propres à chaque établissement.",
      link: "Voir l’expérience client",
      features: [
        {
          title: "Votre marque, votre accueil",
          description: "Une page qui ressemble à votre café.",
        },
        {
          title: "Vos récompenses, vos règles",
          description: "Un programme de fidélité indépendant.",
        },
        {
          title: "Une communauté réunie",
          description: "Un compte utilisable dans plusieurs cafés.",
        },
      ],
    },
    footer: {
      tagline: "Chaque visite mérite un accueil chaleureux.",
      note: "Imaginé dans l’esprit de l’hospitalité.",
    },
  },
  tn: {
    pageTitle: "afrah-biya — Kol ziyara testahel trahib",
    navigation: {
      home: "afrah-biya, erja3 lel page principale",
      label: "Navigation principale",
      howItWorks: "Kifech tekhdem",
      forBusinesses: "Lil mahallat",
      discover: "Ektechef el fekra",
      chooseLanguage: "Ikhtar el logha",
      languageNames: { en: "Anglais", fr: "Français", tn: "Tounsi" },
    },
    hero: {
      eyebrow: "Chwaya akther 7nan fi kol ziyara",
      headingBefore: "Kol ziyara testahel",
      headingEmphasis: "trahib w far7a.",
      description:
        "afrah-biya t3awen el mahallat el ma7alliya y9awwiw el 3ala9a m3a el 3bed eli y3awdou yzourouhom, b récompenses sghar w mta3hom.",
      howItWorks: "Chouf kifech tekhdem",
      forBusinesses: "Lil mahallat el ma7alliya",
      note: "B rou7 el dhyefa ettounsia",
    },
    loyalty: {
      previewLabel: "Exemple mta3 carte fidélité lel café",
      shopDescription: "Café mte3kom fi 7oumtkom",
      kicker: "CARTE FIDÉLITÉ MTE3EK",
      heading: "El far7a wallat 9riba.",
      instruction: "Jamma3 tampon m3a kol café yet2akked.",
      stampsLabel: "Jamma3t 4 tampons men 5",
      coffees: "4 cafés men 5",
      remaining: "B9alek wa7ed",
      progressLabel: "El progression: 4 cafés men 5",
      reward: "El café jey 3lina",
      rewardHint: "Café wa7ed e5er bech te5ou récompense mte3ek",
      caption: "Compte wa7ed. Carte fi kol café t7ebbou.",
    },
    highlights: {
      label: "Chnowa ta3tik el plateforme",
      eyebrow: "HAJAT BHIIN, B S'HOULE",
      account: "Compte wa7ed",
      rewards: "Récompenses kol café wa7dou",
      businesses: "Mahallat 9rabin",
    },
    how: {
      eyebrow: "Kifesh tekhdem el expérience",
      heading: "Moch ken carte de fidélité.",
      description:
        "El fidélité moch ken achat: hiya zeda ennek t7ess rou7ek ma3rouf w mar7ab bik.",
      steps: [
        {
          title: "Ikhtar café t7ebbou",
          description:
            "L9a café yesta3mel afrah-biya w chouf programme fidélité mte3ou.",
        },
        {
          title: "Scan w jamma3",
          description:
            "Scan el QR code mta3 el café bech todkhol lel page w lel carte mte3ek.",
        },
        {
          title: "Far7a sghira testannak",
          description:
            "Ki el café y2akked el achat, yetzedlek tampon w te9reb lel récompense.",
        },
      ],
    },
    businesses: {
      eyebrow: "Lil blayes elli n7ebbouhom",
      heading: "El clients mte3ek yestahelou far7a.",
      description:
        "Kol café 3andou page/site b logo w couleurs mte3ou, w el QR code ywasel lel page mte3ou. El client ya3mel compte wa7ed fi afrah-biya w yesta3mlou fi barcha cafés, ama tampons w récompenses kol café wa7dou.",
      link: "Chouf expérience mta3 el client",
      features: [
        {
          title: "Logo w accueil mte3ek",
          description: "Page café b identité mte3ou.",
        },
        {
          title: "Programme fidélité mte3ek",
          description: "El récompenses mte3ek, wa7adhom 3al cafés lokhrin.",
        },
        {
          title: "Compte wa7ed lel client",
          description: "Yesta3mlou fi barcha cafés.",
        },
      ],
    },
    footer: {
      tagline: "Kol ziyara testahel trahib w far7a.",
      note: "Mabni b rou7 ettounsiya.",
    },
  },
};
