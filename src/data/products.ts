export const productCategories=["AI & Creative Tools","Productivity & Intelligence","Web & Mobile","Games"] as const;
export type ProductCategory=typeof productCategories[number];
export type ProductMedia={cover:string;alt:string;label:string;source:"screenshot"|"illustration"|"cover"|"asset";width:number;height:number;orientation?:"portrait"|"landscape";needsCapture?:boolean};
export type PortfolioProduct={slug:string;name:string;category:ProductCategory;kind:string;description:string;status:string;featured:boolean;accent:string;media:ProductMedia|null;gameplay?:ProductMedia[];caseStudyUrl?:string};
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
      "cover": "/portfolio-media/products/ai-design-studio-ec8d4986832e.webp",
      "alt": "AI Design Studio — Original application workspace screenshot",
      "label": "Original application workspace screenshot",
      "source": "screenshot",
      "orientation": "landscape",
      "needsCapture": false,
      "width": 1440,
      "height": 900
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
      "cover": "/portfolio-media/products/content-studio-redacted-c35be031213a.webp",
      "alt": "Content Studio News workspace header, sidebar and four regional tabs; account identity redacted",
      "label": "Original news workspace · account identity redacted",
      "source": "screenshot",
      "orientation": "landscape",
      "needsCapture": false,
      "width": 1348,
      "height": 390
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
      "cover": "/portfolio-media/products/social-intelligence-8fb85d49973a.webp",
      "alt": "Social Media Intelligence — original dashboard screenshot with operational data redacted",
      "label": "Original analytics workspace · operational data redacted",
      "source": "screenshot",
      "orientation": "landscape",
      "needsCapture": false,
      "width": 1348,
      "height": 926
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
      "cover": "/portfolio-media/products/content-tracker-cover-c8f797c0653a.webp",
      "alt": "Content Tracker original case-study title artwork, with black typography on a warm paper background",
      "label": "Original case-study cover",
      "source": "cover",
      "orientation": "landscape",
      "needsCapture": true,
      "width": 1200,
      "height": 630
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
      "cover": "/portfolio-media/products/splitmate-c9a44627ee58.webp",
      "alt": "SplitMate — Original public sign-in screen (workspace capture pending)",
      "label": "Original public sign-in screen (workspace capture pending)",
      "source": "screenshot",
      "orientation": "portrait",
      "needsCapture": true,
      "width": 430,
      "height": 932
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
      "cover": "/portfolio-media/products/clip-studio-public-site-2e113395e942.webp",
      "alt": "Clip Studio — Original product website (Windows app capture pending)",
      "label": "Original product website (Windows app capture pending)",
      "source": "screenshot",
      "orientation": "landscape",
      "needsCapture": true,
      "width": 1440,
      "height": 900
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
    "media": {
      "cover": "/portfolio-media/products/speak-and-send-39d60e7bd7ba.webp",
      "alt": "Speak & Send — Original mobile web application screenshot",
      "label": "Original mobile web application screenshot",
      "source": "screenshot",
      "orientation": "portrait",
      "needsCapture": false,
      "width": 430,
      "height": 932
    }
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
      "cover": "/portfolio-media/products/balaganesh-jewellers-a90bd11cfe81.webp",
      "alt": "Balaganesh Jewellers — Original Android customer-app catalogue · website capture pending",
      "label": "Original Android customer-app catalogue · website capture pending",
      "source": "screenshot",
      "orientation": "portrait",
      "needsCapture": true,
      "width": 320,
      "height": 640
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
      "cover": "/portfolio-media/products/campushire-redacted-ea0ca1077b20.webp",
      "alt": "CampusHire QA dashboard with recruitment overview and candidate details redacted",
      "label": "Original QA dashboard · candidate details redacted",
      "source": "screenshot",
      "orientation": "landscape",
      "needsCapture": false,
      "width": 1440,
      "height": 900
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
    "media": {
      "cover": "/portfolio-media/products/telugu-caption-studio-05afe98478e6.webp",
      "alt": "Telugu Caption Studio — Original public welcome screen · workspace capture pending",
      "label": "Original public welcome screen · workspace capture pending",
      "source": "screenshot",
      "orientation": "landscape",
      "needsCapture": true,
      "width": 1440,
      "height": 900
    }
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
    "media": {
      "cover": "/portfolio-media/products/digital-jathagam-studio-9a1d094ffbe8.webp",
      "alt": "Digital Jathagam Studio — Original local prototype and sample report preview",
      "label": "Original local prototype and sample report preview",
      "source": "screenshot",
      "orientation": "landscape",
      "needsCapture": false,
      "width": 1440,
      "height": 900
    }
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
      "cover": "/portfolio-media/products/vasool-babu-game-51042f96bcc0.webp",
      "alt": "Vasool Babu Birthday game entry screen showing the cake-mountain challenge",
      "label": "Original game entry screen",
      "source": "screenshot",
      "orientation": "landscape",
      "needsCapture": false,
      "width": 1440,
      "height": 900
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
    "media": {
      "cover": "/portfolio-media/products/praja-parugu-7a9781e26fad.webp",
      "alt": "Praja Parugu development build showing the Telugu start screen over the 3D village scene",
      "label": "Original 3D development-build entry screen",
      "source": "screenshot",
      "orientation": "landscape",
      "needsCapture": false,
      "width": 1440,
      "height": 900
    },
    "gameplay": [
      {
        "cover": "/portfolio-media/products/praja-parugu-gameplay-01-e39fa2474e63.webp",
        "alt": "Praja Parugu runner in the actual 3D village gameplay scene",
        "label": "Original gameplay · running scene",
        "source": "screenshot",
        "orientation": "landscape",
        "needsCapture": false,
        "width": 1440,
        "height": 900
      },
      {
        "cover": "/portfolio-media/products/praja-parugu-gameplay-02-0ba1b3554dc1.webp",
        "alt": "Praja Parugu player jumping during actual 3D gameplay",
        "label": "Original gameplay · jumping scene",
        "source": "screenshot",
        "orientation": "landscape",
        "needsCapture": false,
        "width": 1440,
        "height": 900
      }
    ]
  }
];
