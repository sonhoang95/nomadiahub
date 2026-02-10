/**
 * Austin, TX Market Data for Mid-Term Rental Analysis
 *
 * This file contains employer locations, points of interest, and persona
 * matching logic specifically for the Austin metropolitan area.
 */

// ============================================
// Types
// ============================================

export type TenantPersona =
  | "travel_healthcare"
  | "tech_worker"
  | "corporate_relocator"
  | "traveling_family"
  | "digital_nomad"
  | "contract_worker"
  | "government_military"
  | "university_affiliated";

export type POICategory =
  | "hospital"
  | "tech_company"
  | "corporate_hq"
  | "university"
  | "government"
  | "military"
  | "coworking"
  | "manufacturing"
  | "construction"
  | "school_district";

export interface PointOfInterest {
  name: string;
  category: POICategory;
  lat: number;
  lon: number;
  size: "major" | "medium" | "small";
  employeeCount?: number;
  description?: string;
  relevantPersonas: TenantPersona[];
}

export interface PersonaMatch {
  persona: TenantPersona;
  score: number; // 0-100
  label: string;
  description: string;
  icon: string;
  nearbyPOIs: {
    name: string;
    category: POICategory;
    distance: number; // miles
  }[];
  demandLevel: "high" | "medium" | "low";
  avgStayLength: string;
  priceRange: string;
  keyFeatures: string[];
}

export interface MarketAnalysis {
  topPersonas: PersonaMatch[];
  overallDemand: "high" | "medium" | "low";
  marketInsights: string[];
  competitiveAdvantages: string[];
  recommendations: string[];
}

// ============================================
// Austin Points of Interest Database
// ============================================

export const AUSTIN_POIS: PointOfInterest[] = [
  // ============================================
  // HOSPITALS & MEDICAL CENTERS
  // ============================================
  {
    name: "Dell Seton Medical Center",
    category: "hospital",
    lat: 30.3015,
    lon: -97.7235,
    size: "major",
    employeeCount: 5000,
    description: "Level 1 Trauma Center, UT teaching hospital",
    relevantPersonas: ["travel_healthcare"],
  },
  {
    name: "St. David's Medical Center",
    category: "hospital",
    lat: 30.2897,
    lon: -97.7196,
    size: "major",
    employeeCount: 4000,
    description: "Major downtown hospital",
    relevantPersonas: ["travel_healthcare"],
  },
  {
    name: "Ascension Seton Northwest",
    category: "hospital",
    lat: 30.4175,
    lon: -97.7442,
    size: "major",
    employeeCount: 2500,
    description: "Northwest Austin hospital",
    relevantPersonas: ["travel_healthcare"],
  },
  {
    name: "St. David's North Austin Medical Center",
    category: "hospital",
    lat: 30.4371,
    lon: -97.6759,
    size: "major",
    employeeCount: 3000,
    description: "North Austin hospital",
    relevantPersonas: ["travel_healthcare"],
  },
  {
    name: "Baylor Scott & White - Lakeway",
    category: "hospital",
    lat: 30.3633,
    lon: -97.9786,
    size: "medium",
    employeeCount: 1500,
    description: "West Austin regional hospital",
    relevantPersonas: ["travel_healthcare"],
  },
  {
    name: "Dell Children's Medical Center",
    category: "hospital",
    lat: 30.3047,
    lon: -97.7125,
    size: "major",
    employeeCount: 3500,
    description: "Pediatric specialty hospital",
    relevantPersonas: ["travel_healthcare"],
  },
  {
    name: "St. David's South Austin Medical Center",
    category: "hospital",
    lat: 30.2082,
    lon: -97.8066,
    size: "major",
    employeeCount: 2800,
    description: "South Austin hospital",
    relevantPersonas: ["travel_healthcare"],
  },
  {
    name: "Ascension Seton Williamson",
    category: "hospital",
    lat: 30.5417,
    lon: -97.6886,
    size: "medium",
    employeeCount: 1200,
    description: "Round Rock hospital",
    relevantPersonas: ["travel_healthcare"],
  },
  {
    name: "Cedar Park Regional Medical Center",
    category: "hospital",
    lat: 30.5052,
    lon: -97.8264,
    size: "medium",
    employeeCount: 1000,
    description: "Cedar Park hospital",
    relevantPersonas: ["travel_healthcare"],
  },
  {
    name: "Heart Hospital of Austin",
    category: "hospital",
    lat: 30.4080,
    lon: -97.7091,
    size: "small",
    employeeCount: 800,
    description: "Cardiac specialty hospital",
    relevantPersonas: ["travel_healthcare"],
  },

  // ============================================
  // TECH COMPANIES
  // ============================================
  {
    name: "Tesla Gigafactory Texas",
    category: "tech_company",
    lat: 30.2239,
    lon: -97.6169,
    size: "major",
    employeeCount: 20000,
    description: "Tesla HQ and manufacturing facility",
    relevantPersonas: ["tech_worker", "contract_worker", "corporate_relocator"],
  },
  {
    name: "Apple Austin Campus",
    category: "tech_company",
    lat: 30.4011,
    lon: -97.7259,
    size: "major",
    employeeCount: 10000,
    description: "Apple's second largest campus after Cupertino",
    relevantPersonas: ["tech_worker", "corporate_relocator"],
  },
  {
    name: "Google Austin",
    category: "tech_company",
    lat: 30.2672,
    lon: -97.7431,
    size: "major",
    employeeCount: 5000,
    description: "Downtown Austin tech hub",
    relevantPersonas: ["tech_worker", "digital_nomad", "corporate_relocator"],
  },
  {
    name: "Meta Austin",
    category: "tech_company",
    lat: 30.4020,
    lon: -97.7240,
    size: "major",
    employeeCount: 2500,
    description: "Meta's Austin office near The Domain",
    relevantPersonas: ["tech_worker", "corporate_relocator"],
  },
  {
    name: "Amazon Austin",
    category: "tech_company",
    lat: 30.2690,
    lon: -97.7494,
    size: "major",
    employeeCount: 8000,
    description: "Amazon tech hub downtown",
    relevantPersonas: ["tech_worker", "corporate_relocator"],
  },
  {
    name: "Dell Technologies HQ",
    category: "tech_company",
    lat: 30.4963,
    lon: -97.7261,
    size: "major",
    employeeCount: 13000,
    description: "Dell headquarters in Round Rock",
    relevantPersonas: ["tech_worker", "corporate_relocator"],
  },
  {
    name: "Samsung Austin Semiconductor",
    category: "manufacturing",
    lat: 30.4545,
    lon: -97.6032,
    size: "major",
    employeeCount: 10000,
    description: "Major semiconductor fab - expanding with $17B investment",
    relevantPersonas: ["tech_worker", "contract_worker", "corporate_relocator"],
  },
  {
    name: "Oracle Austin",
    category: "tech_company",
    lat: 30.2672,
    lon: -97.7431,
    size: "major",
    employeeCount: 3000,
    description: "Oracle downtown campus",
    relevantPersonas: ["tech_worker", "corporate_relocator"],
  },
  {
    name: "Indeed Austin",
    category: "tech_company",
    lat: 30.4020,
    lon: -97.7240,
    size: "major",
    employeeCount: 4000,
    description: "Indeed headquarters at The Domain",
    relevantPersonas: ["tech_worker", "digital_nomad", "corporate_relocator"],
  },
  {
    name: "Atlassian Austin",
    category: "tech_company",
    lat: 30.4020,
    lon: -97.7240,
    size: "medium",
    employeeCount: 800,
    description: "Atlassian office at The Domain",
    relevantPersonas: ["tech_worker"],
  },
  {
    name: "IBM Austin",
    category: "tech_company",
    lat: 30.3889,
    lon: -97.7252,
    size: "major",
    employeeCount: 6000,
    description: "IBM major Austin presence",
    relevantPersonas: ["tech_worker", "corporate_relocator"],
  },
  {
    name: "Cisco Austin",
    category: "tech_company",
    lat: 30.4000,
    lon: -97.7250,
    size: "medium",
    employeeCount: 2000,
    description: "Cisco Systems Austin office",
    relevantPersonas: ["tech_worker"],
  },
  {
    name: "3M Austin",
    category: "corporate_hq",
    lat: 30.3890,
    lon: -97.7254,
    size: "medium",
    employeeCount: 1500,
    description: "3M regional office",
    relevantPersonas: ["corporate_relocator"],
  },
  {
    name: "NXP Semiconductors",
    category: "tech_company",
    lat: 30.3955,
    lon: -97.7350,
    size: "major",
    employeeCount: 5000,
    description: "Semiconductor company with major Austin presence",
    relevantPersonas: ["tech_worker", "contract_worker"],
  },
  {
    name: "AMD Austin",
    category: "tech_company",
    lat: 30.4020,
    lon: -97.7545,
    size: "medium",
    employeeCount: 1500,
    description: "AMD development center",
    relevantPersonas: ["tech_worker"],
  },
  {
    name: "Arm Austin",
    category: "tech_company",
    lat: 30.3955,
    lon: -97.7355,
    size: "medium",
    employeeCount: 1000,
    description: "ARM Holdings Austin R&D",
    relevantPersonas: ["tech_worker"],
  },

  // ============================================
  // UNIVERSITIES
  // ============================================
  {
    name: "University of Texas at Austin",
    category: "university",
    lat: 30.2849,
    lon: -97.7341,
    size: "major",
    employeeCount: 24000,
    description: "Major research university - 51,000 students",
    relevantPersonas: ["university_affiliated", "traveling_family", "digital_nomad"],
  },
  {
    name: "St. Edward's University",
    category: "university",
    lat: 30.2296,
    lon: -97.7553,
    size: "medium",
    employeeCount: 1500,
    description: "Private university in South Austin",
    relevantPersonas: ["university_affiliated"],
  },
  {
    name: "Texas State University - Round Rock",
    category: "university",
    lat: 30.5083,
    lon: -97.6750,
    size: "medium",
    employeeCount: 800,
    description: "Texas State satellite campus",
    relevantPersonas: ["university_affiliated"],
  },
  {
    name: "Austin Community College - Highland",
    category: "university",
    lat: 30.3210,
    lon: -97.7095,
    size: "medium",
    employeeCount: 2000,
    description: "Major ACC campus",
    relevantPersonas: ["university_affiliated"],
  },
  {
    name: "Concordia University Texas",
    category: "university",
    lat: 30.3550,
    lon: -97.8750,
    size: "small",
    employeeCount: 500,
    description: "Private university in NW Austin",
    relevantPersonas: ["university_affiliated"],
  },

  // ============================================
  // GOVERNMENT & MILITARY
  // ============================================
  {
    name: "Texas State Capitol",
    category: "government",
    lat: 30.2747,
    lon: -97.7403,
    size: "major",
    employeeCount: 15000,
    description: "State government complex",
    relevantPersonas: ["government_military", "corporate_relocator"],
  },
  {
    name: "Camp Mabry",
    category: "military",
    lat: 30.3186,
    lon: -97.7639,
    size: "major",
    employeeCount: 3000,
    description: "Texas Military Forces headquarters",
    relevantPersonas: ["government_military"],
  },
  {
    name: "IRS Austin Campus",
    category: "government",
    lat: 30.2150,
    lon: -97.8070,
    size: "major",
    employeeCount: 5000,
    description: "IRS regional processing center",
    relevantPersonas: ["government_military"],
  },
  {
    name: "Federal Courthouse",
    category: "government",
    lat: 30.2680,
    lon: -97.7435,
    size: "medium",
    employeeCount: 800,
    description: "Federal courts and agencies",
    relevantPersonas: ["government_military"],
  },

  // ============================================
  // COWORKING & DIGITAL NOMAD HUBS
  // ============================================
  {
    name: "The Domain",
    category: "coworking",
    lat: 30.4020,
    lon: -97.7240,
    size: "major",
    description: "Major mixed-use development with tech companies, retail, dining",
    relevantPersonas: ["digital_nomad", "tech_worker"],
  },
  {
    name: "Downtown Austin / 2nd Street District",
    category: "coworking",
    lat: 30.2650,
    lon: -97.7450,
    size: "major",
    description: "Urban core with coworking, cafes, tech companies",
    relevantPersonas: ["digital_nomad", "tech_worker"],
  },
  {
    name: "East Austin / East 6th",
    category: "coworking",
    lat: 30.2630,
    lon: -97.7200,
    size: "major",
    description: "Trendy area popular with creatives and remote workers",
    relevantPersonas: ["digital_nomad"],
  },
  {
    name: "Mueller Development",
    category: "coworking",
    lat: 30.2988,
    lon: -97.7025,
    size: "medium",
    description: "Mixed-use urban village with coworking options",
    relevantPersonas: ["digital_nomad", "traveling_family"],
  },
  {
    name: "South Congress (SoCo)",
    category: "coworking",
    lat: 30.2500,
    lon: -97.7500,
    size: "medium",
    description: "Eclectic area with cafes and creative spaces",
    relevantPersonas: ["digital_nomad"],
  },
  {
    name: "WeWork Domain",
    category: "coworking",
    lat: 30.4020,
    lon: -97.7240,
    size: "medium",
    description: "Major coworking space",
    relevantPersonas: ["digital_nomad", "tech_worker"],
  },
  {
    name: "Capital Factory",
    category: "coworking",
    lat: 30.2690,
    lon: -97.7420,
    size: "major",
    description: "Austin's premier startup accelerator and coworking space",
    relevantPersonas: ["digital_nomad", "tech_worker"],
  },

  // ============================================
  // TOP SCHOOL DISTRICTS (for families)
  // ============================================
  {
    name: "Eanes ISD",
    category: "school_district",
    lat: 30.3500,
    lon: -97.8500,
    size: "major",
    description: "Top-rated school district in Westlake",
    relevantPersonas: ["traveling_family"],
  },
  {
    name: "Lake Travis ISD",
    category: "school_district",
    lat: 30.3750,
    lon: -97.9500,
    size: "major",
    description: "Highly-rated district in Lakeway/Bee Cave",
    relevantPersonas: ["traveling_family"],
  },
  {
    name: "Round Rock ISD",
    category: "school_district",
    lat: 30.5083,
    lon: -97.6789,
    size: "major",
    description: "Large well-rated district in Round Rock",
    relevantPersonas: ["traveling_family"],
  },
  {
    name: "Leander ISD",
    category: "school_district",
    lat: 30.5500,
    lon: -97.8500,
    size: "major",
    description: "Fast-growing district in Leander/Cedar Park",
    relevantPersonas: ["traveling_family"],
  },
  {
    name: "Dripping Springs ISD",
    category: "school_district",
    lat: 30.1900,
    lon: -98.0867,
    size: "medium",
    description: "Highly-rated Hill Country district",
    relevantPersonas: ["traveling_family"],
  },
];

// ============================================
// Persona Configuration
// ============================================

export const PERSONA_CONFIG: Record<TenantPersona, {
  label: string;
  icon: string;
  description: string;
  avgStayLength: string;
  priceRange: string;
  keyFeatures: string[];
  relevantCategories: POICategory[];
  maxDistance: number; // miles for "nearby" consideration
  demandFactors: string[];
}> = {
  travel_healthcare: {
    label: "Travel Healthcare",
    icon: "🏥",
    description: "Travel nurses, doctors, and allied health professionals on 13-week contracts",
    avgStayLength: "13 weeks",
    priceRange: "$2,500 - $4,500/month",
    keyFeatures: [
      "Close to hospital (< 5 miles)",
      "Quiet for shift workers",
      "Blackout curtains",
      "Washer/dryer in unit",
      "Parking included",
    ],
    relevantCategories: ["hospital"],
    maxDistance: 8,
    demandFactors: [
      "Austin has 10+ major hospitals with constant travel nurse demand",
      "Dell Seton is a Level 1 trauma center requiring specialized staff",
      "High nurse turnover creates steady demand year-round",
    ],
  },
  tech_worker: {
    label: "Tech Worker",
    icon: "💻",
    description: "Engineers, developers, and tech professionals on project assignments or relocating",
    avgStayLength: "3-6 months",
    priceRange: "$3,000 - $5,500/month",
    keyFeatures: [
      "High-speed internet (1Gbps+)",
      "Dedicated home office space",
      "Near tech corridor",
      "Modern amenities",
      "Video call-ready background",
    ],
    relevantCategories: ["tech_company", "manufacturing"],
    maxDistance: 12,
    demandFactors: [
      "Austin is #1 tech hub outside Silicon Valley",
      "Tesla Gigafactory employs 20,000+ with constant hiring",
      "Apple, Google, Meta all expanding Austin presence",
      "Samsung $17B fab expansion bringing thousands of workers",
    ],
  },
  corporate_relocator: {
    label: "Corporate Relocator",
    icon: "🏢",
    description: "Executives and professionals relocating while house hunting or on extended assignments",
    avgStayLength: "2-4 months",
    priceRange: "$4,000 - $8,000/month",
    keyFeatures: [
      "Upscale neighborhood",
      "Professional aesthetic",
      "Full kitchen",
      "Garage parking",
      "Near corporate campuses",
    ],
    relevantCategories: ["tech_company", "corporate_hq"],
    maxDistance: 15,
    demandFactors: [
      "Major companies relocating HQs to Austin (Oracle, Tesla)",
      "Constant executive movements between offices",
      "High-income renters with company housing budgets",
    ],
  },
  traveling_family: {
    label: "Traveling Family",
    icon: "👨‍👩‍👧‍👦",
    description: "Families relocating for work, between homes, or on extended assignments",
    avgStayLength: "2-6 months",
    priceRange: "$3,500 - $6,000/month",
    keyFeatures: [
      "3+ bedrooms",
      "Good school district",
      "Safe neighborhood",
      "Backyard/outdoor space",
      "Family-friendly amenities",
    ],
    relevantCategories: ["school_district", "tech_company", "corporate_hq"],
    maxDistance: 10,
    demandFactors: [
      "Austin's population growing 2%+ annually",
      "Families relocating for tech jobs",
      "Top school districts attract families",
      "House hunting can take 2-4 months in competitive market",
    ],
  },
  digital_nomad: {
    label: "Digital Nomad",
    icon: "🌍",
    description: "Remote workers and freelancers seeking flexible, inspiring workspaces",
    avgStayLength: "1-3 months",
    priceRange: "$2,000 - $4,000/month",
    keyFeatures: [
      "High-speed internet",
      "Near cafes and coworking",
      "Walkable neighborhood",
      "Instagram-worthy space",
      "Flexible booking",
    ],
    relevantCategories: ["coworking"],
    maxDistance: 5,
    demandFactors: [
      "Austin is a top digital nomad destination in the US",
      "Strong coffee shop and coworking culture",
      "Live music and food scene attracts remote workers",
      "No state income tax is attractive for freelancers",
    ],
  },
  contract_worker: {
    label: "Contract Worker",
    icon: "🔧",
    description: "Construction, manufacturing, and project-based workers on temporary assignments",
    avgStayLength: "3-12 months",
    priceRange: "$1,800 - $3,000/month",
    keyFeatures: [
      "Affordable pricing",
      "Easy highway access",
      "Parking for work vehicles",
      "Washer/dryer",
      "No frills, functional",
    ],
    relevantCategories: ["manufacturing", "construction"],
    maxDistance: 15,
    demandFactors: [
      "Samsung fab expansion = multi-year construction project",
      "Tesla Gigafactory constant expansion",
      "Austin infrastructure projects ongoing",
      "Affordable housing shortage means workers need MTR options",
    ],
  },
  government_military: {
    label: "Government & Military",
    icon: "🏛️",
    description: "Government employees, military personnel, and contractors on temporary duty",
    avgStayLength: "3-12 months",
    priceRange: "$2,200 - $3,800/month",
    keyFeatures: [
      "Near government facilities",
      "GSA rate compatible",
      "Secure building",
      "Professional environment",
      "Reliable utilities",
    ],
    relevantCategories: ["government", "military"],
    maxDistance: 10,
    demandFactors: [
      "Texas Capitol brings legislative staff during sessions",
      "Camp Mabry has rotating military personnel",
      "Federal agencies have Austin presence",
      "Government per diem rates support MTR pricing",
    ],
  },
  university_affiliated: {
    label: "University Affiliated",
    icon: "🎓",
    description: "Visiting professors, researchers, graduate students, and academic professionals",
    avgStayLength: "1 semester - 1 year",
    priceRange: "$1,800 - $3,500/month",
    keyFeatures: [
      "Near campus",
      "Quiet study space",
      "Good internet",
      "Affordable",
      "Academic community nearby",
    ],
    relevantCategories: ["university"],
    maxDistance: 5,
    demandFactors: [
      "UT Austin hosts visiting scholars year-round",
      "Research collaborations bring temporary faculty",
      "Graduate students need housing during studies",
      "Academic calendar creates predictable demand cycles",
    ],
  },
};

// ============================================
// Distance Calculation
// ============================================

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3959; // Earth's radius in miles
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// ============================================
// Persona Matching Logic
// ============================================

export function analyzePropertyForPersonas(
  lat: number,
  lon: number,
  propertyDetails?: {
    bedrooms?: number;
    sqft?: number;
    propertyType?: string;
  }
): MarketAnalysis {
  const personaScores: PersonaMatch[] = [];

  // Calculate distances to all POIs
  const poiDistances = AUSTIN_POIS.map((poi) => ({
    ...poi,
    distance: calculateDistance(lat, lon, poi.lat, poi.lon),
  }));

  // Analyze each persona
  for (const [personaKey, config] of Object.entries(PERSONA_CONFIG)) {
    const persona = personaKey as TenantPersona;

    // Find nearby relevant POIs
    const relevantPOIs = poiDistances
      .filter(
        (poi) =>
          config.relevantCategories.includes(poi.category) &&
          poi.distance <= config.maxDistance
      )
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 5);

    if (relevantPOIs.length === 0) {
      continue; // Skip personas with no nearby relevant POIs
    }

    // Calculate base score from POI proximity
    let score = 0;

    // Score based on number of nearby POIs and their distance
    for (const poi of relevantPOIs) {
      const distanceScore = Math.max(0, 100 - (poi.distance / config.maxDistance) * 100);
      const sizeMultiplier = poi.size === "major" ? 1.5 : poi.size === "medium" ? 1.0 : 0.7;
      score += distanceScore * sizeMultiplier;
    }

    // Normalize to 0-100
    score = Math.min(100, Math.round(score / relevantPOIs.length));

    // Adjust score based on property details
    if (propertyDetails) {
      // Traveling families need 3+ bedrooms
      if (persona === "traveling_family") {
        if (propertyDetails.bedrooms && propertyDetails.bedrooms >= 3) {
          score += 15;
        } else if (propertyDetails.bedrooms && propertyDetails.bedrooms < 3) {
          score -= 30;
        }
      }

      // Corporate relocators prefer larger spaces
      if (persona === "corporate_relocator" && propertyDetails.sqft) {
        if (propertyDetails.sqft >= 1500) {
          score += 10;
        }
      }
    }

    // Cap score at 100
    score = Math.min(100, Math.max(0, score));

    // Determine demand level
    let demandLevel: "high" | "medium" | "low" = "low";
    if (score >= 70) demandLevel = "high";
    else if (score >= 40) demandLevel = "medium";

    // Only include if score is meaningful
    if (score >= 25) {
      personaScores.push({
        persona,
        score,
        label: config.label,
        description: config.description,
        icon: config.icon,
        nearbyPOIs: relevantPOIs.map((poi) => ({
          name: poi.name,
          category: poi.category,
          distance: Math.round(poi.distance * 10) / 10,
        })),
        demandLevel,
        avgStayLength: config.avgStayLength,
        priceRange: config.priceRange,
        keyFeatures: config.keyFeatures,
      });
    }
  }

  // Sort by score descending
  personaScores.sort((a, b) => b.score - a.score);

  // Take top 4 personas
  const topPersonas = personaScores.slice(0, 4);

  // Generate market insights
  const marketInsights = generateMarketInsights(topPersonas, poiDistances);
  const competitiveAdvantages = generateCompetitiveAdvantages(topPersonas);
  const recommendations = generateRecommendations(topPersonas, propertyDetails);

  // Determine overall demand
  let overallDemand: "high" | "medium" | "low" = "low";
  if (topPersonas.length >= 3 && topPersonas[0]?.score >= 60) {
    overallDemand = "high";
  } else if (topPersonas.length >= 2 && topPersonas[0]?.score >= 40) {
    overallDemand = "medium";
  }

  return {
    topPersonas,
    overallDemand,
    marketInsights,
    competitiveAdvantages,
    recommendations,
  };
}

function generateMarketInsights(
  topPersonas: PersonaMatch[],
  _poiDistances: (PointOfInterest & { distance: number })[]
): string[] {
  const insights: string[] = [];

  if (topPersonas.length === 0) {
    insights.push("This location has limited proximity to major employers and institutions.");
    insights.push("Consider marketing to digital nomads or long-term renters instead.");
    return insights;
  }

  // Add persona-specific insights
  const topPersona = topPersonas[0];
  if (topPersona.score >= 70) {
    insights.push(
      `Strong ${topPersona.label} demand - ${topPersona.nearbyPOIs[0]?.name} is only ${topPersona.nearbyPOIs[0]?.distance} miles away`
    );
  }

  // Check for multi-persona appeal
  if (topPersonas.length >= 3 && topPersonas[2].score >= 50) {
    insights.push("Excellent location with appeal to multiple tenant types, reducing vacancy risk");
  }

  // Tech hub insight
  const techScore = topPersonas.find((p) => p.persona === "tech_worker");
  if (techScore && techScore.score >= 60) {
    insights.push("Located in Austin's tech corridor - high demand from relocating tech workers");
  }

  // Healthcare insight
  const healthcareScore = topPersonas.find((p) => p.persona === "travel_healthcare");
  if (healthcareScore && healthcareScore.score >= 60) {
    insights.push("Near major hospital(s) - travel nurse demand is consistent year-round");
  }

  // Family insight
  const familyScore = topPersonas.find((p) => p.persona === "traveling_family");
  if (familyScore && familyScore.score >= 50) {
    insights.push("Good school district access - attracts relocating families willing to pay premium");
  }

  return insights.slice(0, 4);
}

function generateCompetitiveAdvantages(topPersonas: PersonaMatch[]): string[] {
  const advantages: string[] = [];

  for (const persona of topPersonas.slice(0, 2)) {
    if (persona.nearbyPOIs.length > 0 && persona.nearbyPOIs[0].distance < 3) {
      advantages.push(
        `Walking/biking distance to ${persona.nearbyPOIs[0].name}`
      );
    }
  }

  const uniqueCategories = new Set(
    topPersonas.flatMap((p) => p.nearbyPOIs.map((poi) => poi.category))
  );

  if (uniqueCategories.size >= 3) {
    advantages.push("Diverse employer base reduces dependence on single industry");
  }

  if (topPersonas.some((p) => p.persona === "digital_nomad" && p.score >= 50)) {
    advantages.push("Near Austin's vibrant dining and entertainment scene");
  }

  return advantages.slice(0, 3);
}

function generateRecommendations(
  topPersonas: PersonaMatch[],
  propertyDetails?: { bedrooms?: number; sqft?: number; propertyType?: string }
): string[] {
  const recommendations: string[] = [];

  if (topPersonas.length === 0) {
    recommendations.push("Consider long-term rental strategy for this location");
    return recommendations;
  }

  const topPersona = topPersonas[0];

  // Persona-specific recommendations
  if (topPersona.persona === "travel_healthcare") {
    recommendations.push("Install blackout curtains for night-shift workers");
    recommendations.push("Ensure washer/dryer in unit - essential for healthcare workers");
    recommendations.push("List on Furnished Finder and Travel Nurse Housing Facebook groups");
  } else if (topPersona.persona === "tech_worker") {
    recommendations.push("Invest in high-speed internet (1Gbps fiber if available)");
    recommendations.push("Create dedicated home office space with good lighting");
    recommendations.push("List on corporate housing sites and Airbnb monthly");
  } else if (topPersona.persona === "traveling_family") {
    recommendations.push("Highlight school district in listings");
    recommendations.push("Ensure kid-friendly setup with safety features");
    recommendations.push("Consider adding outdoor play equipment");
  } else if (topPersona.persona === "digital_nomad") {
    recommendations.push("Create Instagram-worthy interior design");
    recommendations.push("Provide standing desk and ergonomic chair");
    recommendations.push("List on Airbnb with monthly discounts");
  }

  // Property-specific recommendations
  if (propertyDetails?.bedrooms && propertyDetails.bedrooms >= 4) {
    recommendations.push("Large property ideal for corporate group housing or family relocations");
  }

  return recommendations.slice(0, 4);
}

// ============================================
// Export helper for finding POIs by category
// ============================================

export function findNearbyPOIs(
  lat: number,
  lon: number,
  category: POICategory,
  maxDistance: number = 10,
  limit: number = 5
): (PointOfInterest & { distance: number })[] {
  return AUSTIN_POIS
    .filter((poi) => poi.category === category)
    .map((poi) => ({
      ...poi,
      distance: calculateDistance(lat, lon, poi.lat, poi.lon),
    }))
    .filter((poi) => poi.distance <= maxDistance)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit);
}

// ============================================
// Export all hospitals (for backwards compatibility)
// ============================================

export function findNearestHospitals(lat: number, lon: number, count: number = 3) {
  return findNearbyPOIs(lat, lon, "hospital", 20, count);
}
