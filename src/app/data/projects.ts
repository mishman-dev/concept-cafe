export interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  fullDescription: string;
  client: string;
  location: string;
  completionDate: string;
  duration: string;
  area: string;
  teamSize: number;
  budget: string;
  stats: {
    icon: string;
    value: string;
    label: string;
  }[];
  gradient: string;
  images: {
    thumbnail: string;
    model3D: string;
    actual: string[];
    comparison: {
      before: string;
      after: string;
    }[];
  };
  features: string[];
  challenges: string[];
  solutions: string[];
  technologies: string[];
}

export const projects: Project[] = [
  {
  id: "HONOR Flagship Store - One Galle Face",
  category: "Retail Showroom",
  title: "HONOR Exclusive Store",
  description:
    "Design, fabrication, and complete interior fit-out of the HONOR Exclusive Store at One Galle Face, delivering a premium retail experience that reflects HONOR's global brand identity.",

  fullDescription:
    "Concept Café successfully designed and delivered the HONOR Exclusive Store at One Galle Face Mall. The project features a contemporary retail layout with premium wood finishes, illuminated branding, integrated product display systems, large-format LED lightboxes, mirrored ceiling elements, and ambient lighting to create an immersive customer experience. Every detail was carefully crafted to showcase HONOR's smartphones, laptops, wearables, and smart accessories while maintaining a clean, modern, and technology-focused retail environment.",

  client: "HONOR Sri Lanka",
  location: "One Galle Face Mall, Colombo, Sri Lanka",
  completionDate: "2025",
  duration: "30 Days",
  area: "1,200 Sq Ft",
  teamSize: 10,
  budget: "Confidential",

  stats: [
    {
      icon: "Ruler",
      value: "1,200",
      label: "Sq Ft",
    },
    {
      icon: "Clock",
      value: "30",
      label: "Days",
    },
    {
      icon: "CheckCircle",
      value: "100%",
      label: "Completed",
    },
  ],

  gradient: "from-orange-500 to-amber-500",

  images: {
    thumbnail: "",
    model3D: "",
    actual: [
      "/projects/honor-ogf/image-1.jpg",
      "/projects/honor-ogf/image-2.jpg",
      "/projects/honor-ogf/image-3.jpg",
    ],
    comparison: [
      {
        before: "/projects/honor-ogf/before-1.jpg",
        after: "/projects/honor-ogf/after-1.jpg",
      },
      {
        before: "/projects/honor-ogf/before-2.jpg",
        after: "/projects/honor-ogf/after-2.jpg",
      },
    ],
  },

  features: [
    "Premium illuminated HONOR branding",
    "Custom-designed smartphone display tables",
    "Dedicated laptop and tablet experience zones",
    "Integrated LED lightbox advertising panels",
    "Warm ambient lighting with concealed LED strips",
    "Mirror ceiling feature with linear lighting",
    "Custom shelving for accessories and wearables",
    "Premium wood and matte finish interior",
    "Smart cable management for live demo devices",
    "Modern retail layout for enhanced customer flow",
  ],

  challenges: [
    "Maintaining HONOR's international retail design standards",
    "Integrating large illuminated display panels within the existing mall infrastructure",
    "Ensuring concealed wiring for all live demonstration devices",
    "Completing the project within a strict retail opening schedule",
  ],

  solutions: [
    "Developed custom-built display furniture tailored to HONOR products",
    "Installed integrated cable management systems for a clean presentation",
    "Used modular fabrication techniques to accelerate installation",
    "Implemented layered ambient and feature lighting to enhance product visibility",
  ],

  technologies: [
    "LED Lightbox Displays",
    "Illuminated Brand Signage",
    "Custom Retail Display Systems",
    "Integrated Power & Cable Management",
    "Premium Interior Joinery",
    "Architectural Ambient Lighting",
  ],
},
  {
  id: "Camera Finevision - Unity Plaza",
  category: "Retail Showroom",
  title: "Camera Finevision Experience Store",

  description:
    "Complete design, fabrication, and interior fit-out of Camera Finevision's flagship retail showroom at Unity Plaza, creating a premium shopping experience for photography and videography professionals.",

  fullDescription:
    "Concept Café designed and delivered the Camera Finevision showroom at Unity Plaza, transforming the retail space into a modern destination for photography enthusiasts and professionals. The showroom features premium display counters, illuminated product showcases, custom shelving, branded display zones, consultation areas, and a comfortable customer lounge. Warm wood finishes, textured feature walls, integrated LED lighting, and organized product displays provide an inviting environment while effectively showcasing cameras, lenses, lighting equipment, drones, audio accessories, and professional filmmaking gear.",

  client: "Camera Finevision",
  location: "Unity Plaza, Colombo, Sri Lanka",
  completionDate: "2024",
  duration: "28 Days",
  area: "1,000 Sq Ft",
  teamSize: 8,
  budget: "Confidential",

  stats: [
    {
      icon: "Ruler",
      value: "1,000",
      label: "Sq Ft",
    },
    {
      icon: "Clock",
      value: "28",
      label: "Days",
    },
    {
      icon: "CheckCircle",
      value: "100%",
      label: "Completed",
    },
  ],

  gradient: "from-blue-600 to-indigo-600",

  images: {
    thumbnail: "",
    model3D: "",
    actual: [
      "/projects/camera-finevision/image-1.jpg",
      "/projects/camera-finevision/image-2.jpg",
      "/projects/camera-finevision/image-3.jpg",
    ],
    comparison: [
      {
        before: "/projects/camera-finevision/before-1.jpg",
        after: "/projects/camera-finevision/after-1.jpg",
      },
      {
        before: "/projects/camera-finevision/before-2.jpg",
        after: "/projects/camera-finevision/after-2.jpg",
      },
    ],
  },

  features: [
    "Premium camera and accessory display counters",
    "Custom illuminated product shelving",
    "Dedicated brand experience zones",
    "Integrated LED display lighting",
    "Professional consultation workspace",
    "Comfortable customer lounge area",
    "Textured feature walls with illuminated branding",
    "Custom glass showcases for premium equipment",
    "Open showroom layout for easy customer navigation",
    "Premium wood flooring and joinery throughout",
  ],

  challenges: [
    "Maximizing product display capacity within a compact retail footprint",
    "Creating dedicated display zones for multiple international brands",
    "Providing secure yet accessible displays for high-value camera equipment",
    "Maintaining clear customer circulation throughout the showroom",
  ],

  solutions: [
    "Designed modular display counters with integrated storage",
    "Implemented layered ambient and accent LED lighting to highlight products",
    "Created brand-specific merchandising zones for improved customer experience",
    "Optimized the showroom layout to balance display density and open circulation",
  ],

  technologies: [
    "Custom Retail Display Systems",
    "LED Accent Lighting",
    "Glass Display Cabinets",
    "Integrated Branding Signage",
    "Premium Interior Joinery",
    "Modular Product Display Solutions",
  ],
},
  {
  id: "creative-technologies-unity-plaza",
  category: "Retail Store Fit-Out & Interior Manufacturing",
  title: "Creative Technologies - Unity Plaza",
  description: "Modern retail interior fit-out and custom signage design for a premium computer accessories boutique.",
  fullDescription: "A comprehensive interior execution and custom retail display manufacturing project completed for Creative Technologies at Unity Plaza. The project featured custom-fabricated black and red central island display counters, illuminated wall-mounted product racks, vertical slat-wall backdrops with 3D backlit acrylic branding, high-resolution large-format lightboxes, and a full-glass exterior facade.",
  client: "Creative Technologies",
  location: "Unity Plaza, Colombo, Sri Lanka",
  completionDate: "2026",
  duration: "45 Days",
  area: "Interior Retail Space",
  teamSize: 10,
  budget: "LKR 8,500,000",
  stats: [
    { icon: "Layers", value: "7+", label: "Brand Zones" },
    { icon: "Lightbulb", value: "100%", label: "LED Illuminated" },
    { icon: "CheckCircle", value: "Custom", label: "Furniture & Signage" },
  ],
  gradient: "from-gray-900 via-red-600 to-black",
  images: {
    thumbnail: "",
    model3D: "",
    actual: [
      "729855583_1544157334169512_1371500975020823350_n.jpg",
      "730354387_1544157464169499_1198615494187303623_n.jpg",
      "730397859_1544156767502902_6033250238548390282_n.jpg",
      "730398208_1544157290836183_5927341902680534491_n.jpg"
    ],
    comparison: [
      { before: "", after: "" },
      { before: "", after: "" },
    ],
  },
  features: [
    "3D illuminated acrylic logo and vertical slat-wall backdrop",
    "Custom geometric ceiling LED lighting panels and black track lighting",
    "Integrated wall shelving with under-shelf warm LED lighting",
    "Illuminated top acrylic brand headers (ASUS, MSI, HP, Lenovo, HAVIT, PNY)",
    "Custom black & red display counters and island laptop tables",
    "Full-height frameless glass store entrance with double doors",
    "Large-format wall-mounted graphic lightboxes",
  ],
  challenges: [
    "Integrating multiple high-density LED systems and track lights into an open black ceiling",
    "Precision fabrication of custom dual-tone display tables with seamless cable management",
    "Executing clean brand segmentation across limited retail wall space",
  ],
  solutions: [
    "Pre-fabricated modular wall racking system with integrated concealed wiring channels",
    "CNC-machined acrylic signage elements and custom-built display counters",
    "Strategic ambient and accent lighting design to emphasize high-value retail items",
  ],
  technologies: [
    "CNC Routing & Acrylic Cutting",
    "Custom Cabinetry & Wood Laminates",
    "Architectural LED & Track Lighting Systems",
    "Large-Format Lightbox Printing",
    "Frameless Architectural Glass Fabrication",
  ],
},
  {
  id: "jkoa-union-place",
  category: "Corporate Experience Center & Retail Interior Fit-Out",
  title: "JKOA - Union Place",
  description: "Modern commercial showroom and experience center fit-out featuring dedicated multi-brand technology zones.",
  fullDescription: "A complete interior design and execution project for the John Keells Office Automation (JKOA) experience center located at Union Place. The layout features custom-built branded display walls for Toshiba e-STUDIO, ASUS ExpertBook, RISO ComColor, and ViewSonic, accented with wood-grain vinyl flooring, recessed ceiling spotlights, linear LED strips, and 3D acrylic branding signage.",
  client: "JKOA (John Keells Office Automation)",
  location: "Union Place, Colombo, Sri Lanka",
  completionDate: "2026",
  duration: "60 Days",
  area: "Commercial Showroom Space",
  teamSize: 12,
  budget: "LKR 14,500,000",
  stats: [
    { icon: "Layers", value: "5+", label: "Brand Zones" },
    { icon: "Lightbulb", value: "100%", label: "LED Illuminated" },
    { icon: "CheckCircle", value: "Custom", label: "Display Plinths" },
  ],
  gradient: "from-blue-700 via-red-600 to-gray-900",
  images: {
    thumbnail: "",
    model3D: "",
    actual: [
      "732036150_1546668120585100_3178040943027892628_n.jpg",
      "732421611_1546667907251788_6173281753002839637_n.jpg",
      "732664046_1546668670585045_8139267629030419648_n.jpg"
    ],
    comparison: [
      { before: "", after: "" },
      { before: "", after: "" },
    ],
  },
  features: [
    "3D illuminated acrylic logo for JKOA and brand partners (Toshiba, ASUS, ComColor)",
    "Custom red glossy feature wall with elevated plinths for multifunction printers",
    "ASUS ExpertBook interactive island display unit with under-counter LED glow",
    "Ceiling-integrated diagonal linear LED strip lighting and recessed downlights",
    "Textured grey wall panels with floating wooden product shelves",
    "Custom L-shaped wooden reception and consultation desk",
    "Light wood-plank vinyl flooring for a warm commercial ambiance",
  ],
  challenges: [
    "Creating distinct brand zones within an open-plan showroom layout while keeping a cohesive visual identity",
    "Supporting heavy commercial multifunction printer hardware on elevated custom display platforms",
    "Integrating linear LED recessed lighting seamlessly into the existing ceiling architecture",
  ],
  solutions: [
    "Used targeted color blocking (Toshiba Red, JKOA Blue/Wood, ASUS Grey) to section the showroom naturally",
    "Engineered heavy-duty reinforced display plinths with concealed wire routing",
    "Custom ceiling channel fabrication for clean flush-mounted linear lighting",
  ],
  technologies: [
    "3D Acrylic Signage & CNC Routing",
    "Custom Commercial Cabinetry & Wood Laminates",
    "Architectural LED Downlighting & Flush Light Strips",
    "Large-Format Lightbox Graphic Printing",
    "Heavy-Duty Display Unit Engineering",
  ],
}
];
