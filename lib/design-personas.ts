import { DesignPersona, PersonaProfile, BudgetTier, MetalFinish, RoomType } from "./design-types";

// ============================================
// Persona Profiles
// ============================================

export const PERSONA_PROFILES: Record<DesignPersona, PersonaProfile> = {
  travel_nurse: {
    id: "travel_nurse",
    name: "Travel Nurse",
    tagline: "Rest & Recover Ready",
    description: "Healthcare professionals on 13-week contracts who work irregular hours and need quality rest",
    icon: "Stethoscope",
    priorities: [
      "Blackout curtains for shift work sleep",
      "Quiet, soundproofed spaces",
      "Easy meal prep kitchen setup",
      "Comfortable, quality sleep setup",
      "Quick laundry access",
      "Reliable WiFi for charting",
    ],
    styleKeywords: ["calming", "minimal", "functional", "spa-like", "cozy", "serene"],
    mustHaveItems: [
      "Blackout curtains (100% light blocking)",
      "White noise machine",
      "Quality mattress with memory foam topper",
      "Coffee maker (drip or single-serve)",
      "Instant Pot or air fryer",
      "Full-length mirror",
      "Bedside charging station",
      "Comfortable seating for decompression",
    ],
    colorPalette: ["soft white", "sage green", "warm gray", "navy blue", "blush pink"],
    avoidItems: [
      "Harsh overhead lighting only",
      "Light-colored curtains",
      "Complex kitchen appliances",
      "High-maintenance plants",
    ],
  },

  digital_nomad: {
    id: "digital_nomad",
    name: "Digital Nomad",
    tagline: "Work From Anywhere",
    description: "Remote workers and entrepreneurs who need productive workspaces and fast internet",
    icon: "Laptop",
    priorities: [
      "Ergonomic workstation setup",
      "Fast, reliable WiFi (mesh system)",
      "Professional video call backdrop",
      "Natural lighting for focus",
      "Standing desk option",
      "Multiple monitor support",
    ],
    styleKeywords: ["modern", "minimal", "tech-forward", "instagram-worthy", "clean", "bright"],
    mustHaveItems: [
      "48\"+ desk with cable management",
      "Ergonomic office chair",
      "Ring light or key light",
      "Monitor stand or arm",
      "Mesh WiFi system",
      "Standing desk converter",
      "Desk lamp with adjustable temperature",
      "Noise-canceling setup friendly",
    ],
    colorPalette: ["white", "light wood", "black accents", "plant green", "warm brass"],
    avoidItems: [
      "Cluttered backgrounds",
      "Poor cable management",
      "Weak single-point WiFi",
      "Dim workspaces",
    ],
  },

  corporate_executive: {
    id: "corporate_executive",
    name: "Corporate Executive",
    tagline: "Executive Comfort",
    description: "Business travelers and executives who expect premium amenities and sophisticated spaces",
    icon: "Briefcase",
    priorities: [
      "Premium finishes and materials",
      "Dedicated home office space",
      "High-end kitchen appliances",
      "Luxury bathroom amenities",
      "Smart home integration",
      "Professional cleaning standards",
    ],
    styleKeywords: ["sophisticated", "luxurious", "refined", "timeless", "elegant", "upscale"],
    mustHaveItems: [
      "King-size bed with premium linens",
      "Executive desk with leather chair",
      "Nespresso or espresso machine",
      "Wine storage or bar area",
      "Smart thermostat and lighting",
      "Rain shower head",
      "Premium toiletries",
      "Blackout automated shades",
    ],
    colorPalette: ["charcoal", "cream", "navy", "gold accents", "rich wood tones"],
    avoidItems: [
      "Budget furniture",
      "Synthetic materials",
      "Basic appliances",
      "Fluorescent lighting",
    ],
  },

  traveling_family: {
    id: "traveling_family",
    name: "Traveling Family",
    tagline: "Family-Friendly Haven",
    description: "Families with children who need safe, practical spaces with room for everyone",
    icon: "Users",
    priorities: [
      "Child-safe environment",
      "Durable, easy-clean surfaces",
      "Entertainment options for kids",
      "Full kitchen for family meals",
      "Separate sleeping areas",
      "Outdoor or play space",
    ],
    styleKeywords: ["welcoming", "durable", "practical", "cheerful", "organized", "family-oriented"],
    mustHaveItems: [
      "Pack-n-play or crib available",
      "High chair for dining",
      "Child safety locks installed",
      "Streaming services with kids content",
      "Board games and toys",
      "Washer and dryer access",
      "Stain-resistant fabrics",
      "Outdoor seating area",
    ],
    colorPalette: ["warm white", "soft blue", "sunny yellow", "grass green", "natural wood"],
    avoidItems: [
      "Sharp-edged furniture",
      "Breakable decor at low heights",
      "White or light upholstery",
      "Glass coffee tables",
    ],
  },
};

// ============================================
// Budget Tier Configurations
// ============================================

export interface BudgetConfig {
  id: BudgetTier;
  name: string;
  description: string;
  priceRangeLabel: string;
  furnishingBudgetPerRoom: number;
  qualityDescriptors: string[];
  recommendedRetailers: string[];
}

export const BUDGET_CONFIGS: Record<BudgetTier, BudgetConfig> = {
  budget: {
    id: "budget",
    name: "Budget-Friendly",
    description: "Smart, affordable choices that don't sacrifice style",
    priceRangeLabel: "$5K - $10K total",
    furnishingBudgetPerRoom: 1500,
    qualityDescriptors: ["affordable", "practical", "functional", "value-focused"],
    recommendedRetailers: ["IKEA", "Target", "Amazon", "Wayfair"],
  },
  mid: {
    id: "mid",
    name: "Quality Balance",
    description: "Quality furniture with thoughtful design investments",
    priceRangeLabel: "$10K - $25K total",
    furnishingBudgetPerRoom: 3500,
    qualityDescriptors: ["quality", "balanced", "durable", "stylish"],
    recommendedRetailers: ["Wayfair", "West Elm", "CB2", "Pottery Barn"],
  },
  luxury: {
    id: "luxury",
    name: "Premium Design",
    description: "High-end materials and designer pieces throughout",
    priceRangeLabel: "$25K+ total",
    furnishingBudgetPerRoom: 8000,
    qualityDescriptors: ["premium", "luxury", "designer", "bespoke"],
    recommendedRetailers: ["West Elm", "Crate & Barrel", "Pottery Barn", "RH"],
  },
};

// ============================================
// Metal Finish Recommendations by Persona
// ============================================

export const PERSONA_METAL_FINISHES: Record<DesignPersona, MetalFinish[]> = {
  travel_nurse: ["brushed_nickel", "chrome", "matte_black"],
  digital_nomad: ["matte_black", "brushed_gold", "chrome"],
  corporate_executive: ["brushed_gold", "oil_rubbed_bronze", "chrome"],
  traveling_family: ["brushed_nickel", "chrome", "matte_black"],
};

// ============================================
// Room Recommendations by Persona
// ============================================

export interface RoomRecommendation {
  roomType: RoomType;
  priority: "essential" | "recommended" | "optional";
  notes: string;
}

export const PERSONA_ROOM_PRIORITIES: Record<DesignPersona, RoomRecommendation[]> = {
  travel_nurse: [
    { roomType: "bedroom", priority: "essential", notes: "Focus on sleep quality with blackout setup" },
    { roomType: "bathroom", priority: "essential", notes: "Spa-like retreat for decompression" },
    { roomType: "kitchen", priority: "recommended", notes: "Easy meal prep focus" },
    { roomType: "living", priority: "recommended", notes: "Comfortable relaxation space" },
    { roomType: "office", priority: "optional", notes: "Simple desk for charting if needed" },
  ],
  digital_nomad: [
    { roomType: "office", priority: "essential", notes: "Primary workspace with ergonomic setup" },
    { roomType: "living", priority: "essential", notes: "Secondary work area with good backdrop" },
    { roomType: "bedroom", priority: "recommended", notes: "Separation from work space" },
    { roomType: "kitchen", priority: "recommended", notes: "Coffee and snack station" },
    { roomType: "bathroom", priority: "optional", notes: "Clean and functional" },
  ],
  corporate_executive: [
    { roomType: "bedroom", priority: "essential", notes: "Premium sleep experience" },
    { roomType: "living", priority: "essential", notes: "Sophisticated entertaining space" },
    { roomType: "office", priority: "essential", notes: "Executive home office" },
    { roomType: "kitchen", priority: "recommended", notes: "High-end appliances" },
    { roomType: "bathroom", priority: "recommended", notes: "Luxury spa bathroom" },
    { roomType: "dining", priority: "optional", notes: "Formal dining if space allows" },
  ],
  traveling_family: [
    { roomType: "living", priority: "essential", notes: "Family gathering and play area" },
    { roomType: "kitchen", priority: "essential", notes: "Full family meal prep" },
    { roomType: "bedroom", priority: "essential", notes: "Comfortable family sleeping" },
    { roomType: "bathroom", priority: "recommended", notes: "Kid-friendly and easy to clean" },
    { roomType: "dining", priority: "recommended", notes: "Family meals together" },
    { roomType: "office", priority: "optional", notes: "If parents need to work" },
  ],
};

// ============================================
// AI Prompt Templates
// ============================================

export interface PromptTemplate {
  basePrompt: string;
  personaModifiers: string;
  budgetModifiers: string;
  roomSpecificNotes: Record<RoomType, string>;
}

export function generateDesignPrompt(
  roomType: RoomType,
  persona: DesignPersona,
  budget: BudgetTier,
  dimensions?: { widthFt: number; lengthFt: number; heightFt?: number }
): string {
  const profile = PERSONA_PROFILES[persona];
  const budgetConfig = BUDGET_CONFIGS[budget];

  const dimensionStr = dimensions
    ? `${dimensions.widthFt}x${dimensions.lengthFt}ft ${roomType}`
    : roomType;

  const budgetDescriptor = budgetConfig.qualityDescriptors.join(", ");

  return `
    Interior design render of a ${dimensionStr} room.
    Style: ${profile.styleKeywords.join(", ")}.
    Target tenant: ${profile.name} - ${profile.description}.
    Budget level: ${budgetDescriptor}.
    Color palette: ${profile.colorPalette.join(", ")}.
    Must include: ${profile.mustHaveItems.slice(0, 4).join(", ")}.
    Avoid: ${profile.avoidItems.slice(0, 2).join(", ")}.
    Photorealistic interior photography, natural lighting, magazine quality.
    8K resolution, architectural digest style.
  `.trim().replace(/\s+/g, " ");
}

export function generateRoomSpecificPrompt(
  roomType: RoomType,
  persona: DesignPersona,
  budget: BudgetTier
): string {
  const basePrompt = generateDesignPrompt(roomType, persona, budget);

  const roomNotes: Record<RoomType, string> = {
    living: "Comfortable seating arrangement, good flow, focal point like fireplace or TV wall",
    bedroom: "Luxurious bed as centerpiece, nightstands, soft lighting, relaxing atmosphere",
    kitchen: "Functional layout, quality appliances visible, organized countertops, good task lighting",
    bathroom: "Spa-like atmosphere, quality fixtures, good lighting, clean lines",
    office: "Professional workspace, ergonomic setup, good natural light, clean backdrop for video calls",
    dining: "Inviting table setting, comfortable seating, ambient lighting, conversation-friendly layout",
  };

  return `${basePrompt} ${roomNotes[roomType]}`;
}

// ============================================
// Finish Schedule Defaults
// ============================================

export interface FinishDefaults {
  paintColors: Array<{ name: string; code: string; brand: "sherwin_williams" | "benjamin_moore" }>;
  flooringRecommendations: string[];
  defaultMetalFinish: MetalFinish;
}

export const PERSONA_FINISH_DEFAULTS: Record<DesignPersona, FinishDefaults> = {
  travel_nurse: {
    paintColors: [
      { name: "Repose Gray", code: "SW 7015", brand: "sherwin_williams" },
      { name: "Sea Salt", code: "SW 6204", brand: "sherwin_williams" },
      { name: "Alabaster", code: "SW 7008", brand: "sherwin_williams" },
    ],
    flooringRecommendations: ["LVP waterproof", "Light oak laminate", "Tile in bathroom"],
    defaultMetalFinish: "brushed_nickel",
  },
  digital_nomad: {
    paintColors: [
      { name: "Extra White", code: "SW 7006", brand: "sherwin_williams" },
      { name: "Agreeable Gray", code: "SW 7029", brand: "sherwin_williams" },
      { name: "Iron Ore", code: "SW 7069", brand: "sherwin_williams" },
    ],
    flooringRecommendations: ["Light wood-look LVP", "White oak hardwood", "Polished concrete"],
    defaultMetalFinish: "matte_black",
  },
  corporate_executive: {
    paintColors: [
      { name: "Hale Navy", code: "HC-154", brand: "benjamin_moore" },
      { name: "White Dove", code: "OC-17", brand: "benjamin_moore" },
      { name: "Revere Pewter", code: "HC-172", brand: "benjamin_moore" },
    ],
    flooringRecommendations: ["Wide plank hardwood", "Natural stone tile", "High-end LVP"],
    defaultMetalFinish: "brushed_gold",
  },
  traveling_family: {
    paintColors: [
      { name: "Simply White", code: "OC-117", brand: "benjamin_moore" },
      { name: "Pale Oak", code: "OC-20", brand: "benjamin_moore" },
      { name: "Quiet Moments", code: "1563", brand: "benjamin_moore" },
    ],
    flooringRecommendations: ["Waterproof LVP", "Durable laminate", "Tile in wet areas"],
    defaultMetalFinish: "brushed_nickel",
  },
};

// ============================================
// Helper Functions
// ============================================

export function getPersonaProfile(persona: DesignPersona): PersonaProfile {
  return PERSONA_PROFILES[persona];
}

export function getBudgetConfig(budget: BudgetTier): BudgetConfig {
  return BUDGET_CONFIGS[budget];
}

export function getRecommendedMetalFinish(persona: DesignPersona): MetalFinish {
  return PERSONA_METAL_FINISHES[persona][0];
}

export function getRoomPriorities(persona: DesignPersona): RoomRecommendation[] {
  return PERSONA_ROOM_PRIORITIES[persona];
}

export function getFinishDefaults(persona: DesignPersona): FinishDefaults {
  return PERSONA_FINISH_DEFAULTS[persona];
}

export function getPersonaList(): PersonaProfile[] {
  return Object.values(PERSONA_PROFILES);
}

export function getBudgetList(): BudgetConfig[] {
  return Object.values(BUDGET_CONFIGS);
}
