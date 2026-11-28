export const productCategories=["AI & Creative Tools","Productivity & Intelligence","Web & Mobile","Games"] as const;
export type ProductCategory=typeof productCategories[number];
export type PortfolioProduct={slug:string;name:string;category:ProductCategory;kind:string;description:string;status:string;featured:boolean;accent:string;media:{cover:string;alt:string;label:string;source:"screenshot"|"illustration"|"cover"|"asset"}|null;caseStudyUrl?:string};
export const portfolioProducts:PortfolioProduct[]=[
  {
    "slug": "ai-design-studio",
    "name": "AI Design Studio",
    "category": "AI & Creative Tools",
    "kind": "Creative production platform",
    "description": "An editable AI-assisted creative environment for image generation, refinement, layer controls, review and export.",
    "status": "",
    "featured": true,
    "accent": "#bda5d5",
    "media": {
      "cover": "/portfolio-media/ai-studio-workspace-82af406d5583.svg",
      "alt": "AI Design Studio — Existing workspace illustration",
      "label": "Existing workspace illustration",
      "source": "illustration"
    },
    "caseStudyUrl": "/work/ai-design-studio"
  },
  {
    "slug": "content-studio",
    "name": "Content Studio",
    "category": "Productivity & Intelligence",
    "kind": "News intelligence platform",
    "description": "A shared content operations workspace for discovery, translation, AI-assisted writing and team review.",
    "status": "",
    "featured": true,
    "accent": "#a7c4aa",
    "media": {
      "cover": "/evidence/content-studio/news-20261021.jpg",
      "alt": "Content Studio — Original news workspace capture",
      "label": "Original news workspace capture",
      "source": "screenshot"
    },
    "caseStudyUrl": "/work/content-studio"
  },
  {
    "slug": "social-media-intelligence",
    "name": "Social Media Intelligence",
    "category": "Productivity & Intelligence",
    "kind": "Social intelligence dashboard",
    "description": "Compare social accounts, organize platform activity and turn fragmented metrics into readable insights.",
    "status": "",
    "featured": true,
    "accent": "#9ab6d7",
    "media": {
      "cover": "/social/social-media-intelligence.png",
      "alt": "Social Media Intelligence — Existing case-study cover",
      "label": "Existing case-study cover",
      "source": "cover"
    },
    "caseStudyUrl": "/work/social-media-intelligence"
  },
  {
    "slug": "content-tracker",
    "name": "Content Tracker",
    "category": "Productivity & Intelligence",
    "kind": "Cross-platform content tracking",
    "description": "A streamlined way for teams to record, find and follow up on published content across accounts and channels.",
    "status": "",
    "featured": true,
    "accent": "#d7ab95",
    "media": {
      "cover": "/social/content-tracker.png",
      "alt": "Content Tracker — Existing case-study cover",
      "label": "Existing case-study cover",
      "source": "cover"
    },
    "caseStudyUrl": "/work/content-tracker"
  },
  {
    "slug": "splitmate",
    "name": "SplitMate",
    "category": "Web & Mobile",
    "kind": "Expense splitting application",
    "description": "A private two-person expense experience with encrypted records, flexible splits, balances and settlements.",
    "status": "",
    "featured": true,
    "accent": "#b2cfc1",
    "media": {
      "cover": "/social/splitmate.png",
      "alt": "SplitMate — Existing case-study cover",
      "label": "Existing case-study cover",
      "source": "cover"
    },
    "caseStudyUrl": "/work/splitmate"
  },
  {
    "slug": "clip-studio",
    "name": "Clip Studio",
    "category": "Productivity & Intelligence",
    "kind": "Windows media utility",
    "description": "A Windows hybrid media utility with output choices, download history and Quick Clip editing.",
    "status": "",
    "featured": true,
    "accent": "#e6b8a3",
    "media": {
      "cover": "/social/clip-studio.png",
      "alt": "Clip Studio — Existing case-study cover",
      "label": "Existing case-study cover",
      "source": "cover"
    },
    "caseStudyUrl": "/work/clip-studio"
  },
  {
    "slug": "speak-and-send",
    "name": "Speak & Send",
    "category": "Productivity & Intelligence",
    "kind": "Voice-to-text · iPhone web app",
    "description": "Speak in any Indian language, get polished English to copy and send.",
    "status": "In testing",
    "featured": false,
    "accent": "#a7c4aa",
    "media": null
  },
  {
    "slug": "balaganesh-jewellers",
    "name": "Balaganesh Jewellers",
    "category": "Web & Mobile",
    "kind": "Client website · Tamil & English",
    "description": "A jewellery website with Thanga Marabu, a monthly gold-savings plan, for a Tirunelveli showroom.",
    "status": "Private preview",
    "featured": false,
    "accent": "#d0b28b",
    "media": {
      "cover": "/portfolio-media/products/bgj-catalogue-b01.webp",
      "alt": "Balaganesh Jewellers — Original showroom catalogue photograph",
      "label": "Original showroom catalogue photograph",
      "source": "asset"
    }
  },
  {
    "slug": "campushire",
    "name": "CampusHire",
    "category": "Productivity & Intelligence",
    "kind": "Internal recruitment tool",
    "description": "A shared dashboard that runs a campus hiring drive, from college outreach to joining.",
    "status": "Internal use",
    "featured": false,
    "accent": "#9ab6d7",
    "media": {
      "cover": "/portfolio-media/products/campushire-icon.svg",
      "alt": "CampusHire — Original CampusHire app mark",
      "label": "Original CampusHire app mark",
      "source": "asset"
    }
  },
  {
    "slug": "telugu-caption-studio",
    "name": "Telugu Caption Studio",
    "category": "AI & Creative Tools",
    "kind": "AI writing tool",
    "description": "Natural Telugu captions from an image or video, written as header, body and footer.",
    "status": "Prototype",
    "featured": false,
    "accent": "#bda5d5",
    "media": null
  },
  {
    "slug": "maata",
    "name": "Maata",
    "category": "Web & Mobile",
    "kind": "Language-learning app",
    "description": "Beginner Kannada for Telugu and English speakers, in short staged lessons.",
    "status": "Early preview",
    "featured": false,
    "accent": "#c7ce99",
    "media": null
  },
  {
    "slug": "digital-jathagam-studio",
    "name": "Digital Jathagam Studio",
    "category": "AI & Creative Tools",
    "kind": "Tamil product · PDF reports",
    "description": "Tamil-first horoscope reports, generated as a printable PDF.",
    "status": "Prototype",
    "featured": false,
    "accent": "#d0b28b",
    "media": null
  },
  {
    "slug": "vasool-babu-birthday",
    "name": "Vasool Babu Birthday",
    "category": "Games",
    "kind": "Browser game · Three.js · Telugu & English",
    "description": "A satirical 3D browser game: climb a cake mountain past five toll gates with a ₹25,000 wallet.",
    "status": "Live",
    "featured": false,
    "accent": "#d7ab95",
    "media": {
      "cover": "/portfolio-media/products/vasool-babu-site-poster.webp",
      "alt": "Vasool Babu Birthday — Original project landing-page video poster (not gameplay)",
      "label": "Original project landing-page video poster (not gameplay)",
      "source": "asset"
    }
  },
  {
    "slug": "praja-parugu",
    "name": "Praja Parugu",
    "category": "Games",
    "kind": "Campaign game · 3D runner",
    "description": "A 3D campaign runner game following Telangana from 2014 to 2028, ending in a playable ballot.",
    "status": "In development",
    "featured": false,
    "accent": "#9ab6d7",
    "media": null
  }
];
