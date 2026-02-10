// ============================================
// Phase 2: Design Studio Types
// ============================================

// Persona types for target tenant profiles
export type DesignPersona =
  | "travel_nurse"
  | "digital_nomad"
  | "corporate_executive"
  | "traveling_family";

// Budget tiers for design recommendations
export type BudgetTier = "budget" | "mid" | "luxury";

// Room types supported by the design system
export type RoomType =
  | "living"
  | "bedroom"
  | "kitchen"
  | "bathroom"
  | "office"
  | "dining";

// Metal finish options for fixtures (consistent throughout property)
export type MetalFinish =
  | "brushed_gold"
  | "matte_black"
  | "chrome"
  | "brushed_nickel"
  | "oil_rubbed_bronze";

// Project status stages
export type ProjectStatus =
  | "draft"
  | "capturing"
  | "generating"
  | "reviewing"
  | "complete";

// Room generation status
export type GenerationStatus =
  | "pending"
  | "analyzing"
  | "generating"
  | "complete"
  | "failed";

// Product categories
export type ProductCategory =
  | "furniture"
  | "lighting"
  | "decor"
  | "textiles"
  | "electronics"
  | "appliances";

// Supported retailers
export type Retailer =
  | "amazon"
  | "wayfair"
  | "west_elm"
  | "cb2"
  | "target"
  | "ikea"
  | "pottery_barn"
  | "crate_barrel";

// Paint brands
export type PaintBrand = "sherwin_williams" | "benjamin_moore";

// Paint finish types
export type PaintFinish = "flat" | "eggshell" | "satin" | "semi_gloss" | "gloss";

// Fixture types for finish schedule
export type FixtureType = "lighting" | "plumbing" | "hardware";

// ============================================
// Persona Profile Types
// ============================================

export interface PersonaProfile {
  id: DesignPersona;
  name: string;
  tagline: string;
  description: string;
  icon: string; // Lucide icon name
  priorities: string[];
  styleKeywords: string[];
  mustHaveItems: string[];
  colorPalette: string[];
  avoidItems: string[];
}

// ============================================
// Room & Project Types
// ============================================

export interface RoomDimensions {
  widthFt: number;
  lengthFt: number;
  heightFt: number;
  sqft?: number;
}

export interface RoomCapture {
  roomType: RoomType;
  name: string;
  photos: File[];
  estimatedDimensions?: RoomDimensions;
}

export interface PhotoAnalysis {
  detectedFeatures: string[];
  estimatedDimensions: RoomDimensions;
  existingFurniture: string[];
  lightingSources: string[];
  windowCount: number;
  doorCount: number;
  flooringType: string;
  wallColor: string;
  confidence: number;
}

// ============================================
// AI Generation Types
// ============================================

export interface DesignGenerationRequest {
  roomId: string;
  persona: DesignPersona;
  budget: BudgetTier;
  metalFinish: MetalFinish;
  stylePreferences?: string[];
  colorPreferences?: string[];
  excludeItems?: string[];
}

export interface DesignGenerationResult {
  success: boolean;
  renderedImages?: string[];
  styleNotes?: string;
  error?: string;
}

export interface GenerationProgress {
  status: GenerationStatus;
  step: string;
  progress: number; // 0-100
  message?: string;
}

// ============================================
// Product Matching Types
// ============================================

export interface MatchedProduct {
  id: string;
  name: string;
  category: ProductCategory;
  description?: string;
  price: number;
  retailer: Retailer;
  productUrl: string;
  imageUrl: string;
  sku?: string;
  confidence: number;
  matchReason?: string;
  coordinates?: ProductCoordinates;
  alternatives?: AlternativeProduct[];
}

export interface ProductCoordinates {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface AlternativeProduct {
  name: string;
  price: number;
  retailer: Retailer;
  productUrl: string;
  imageUrl: string;
}

// ============================================
// Shopping Cart Types
// ============================================

export interface CartItem {
  id: string;
  productId: string;
  product: MatchedProduct;
  quantity: number;
  notes?: string;
}

export interface CartSummary {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  byRetailer: RetailerSummary[];
}

export interface RetailerSummary {
  retailer: Retailer;
  itemCount: number;
  subtotal: number;
  checkoutUrl?: string;
}

// ============================================
// Finish Schedule Types
// ============================================

export interface PaintSpec {
  room: string;
  wall: string; // "all", "accent", "ceiling", etc.
  colorName: string;
  colorCode: string;
  brand: PaintBrand;
  finish: PaintFinish;
  coverage?: string; // e.g., "400 sq ft"
}

export interface FlooringSpec {
  room: string;
  material: string; // "LVP", "hardwood", "tile", etc.
  productName: string;
  acRating?: string; // AC3, AC4, AC5 for laminate
  sku: string;
  pricePerSqft: number;
  color: string;
  waterproof: boolean;
}

export interface FixtureSpec {
  room: string;
  type: FixtureType;
  name: string;
  finish: MetalFinish;
  sku: string;
  brand: string;
  price: number;
  quantity: number;
}

export interface FinishScheduleData {
  projectId: string;
  projectName: string;
  propertyAddress?: string;
  targetPersona: DesignPersona;
  budget: BudgetTier;
  metalFinish: MetalFinish;
  paintSpecs: PaintSpec[];
  flooringSpecs: FlooringSpec[];
  fixtureSpecs: FixtureSpec[];
  styleGuide?: string;
  generatedAt: string;
}

// ============================================
// API Request/Response Types
// ============================================

// Project API
export interface CreateProjectRequest {
  name: string;
  propertyAddress?: string;
  linkedAnalysisId?: string;
  targetPersona: DesignPersona;
  budget: BudgetTier;
  metalFinish?: MetalFinish;
}

export interface UpdateProjectRequest {
  name?: string;
  targetPersona?: DesignPersona;
  budget?: BudgetTier;
  metalFinish?: MetalFinish;
  status?: ProjectStatus;
}

export interface ProjectResponse {
  id: string;
  name: string;
  propertyAddress?: string;
  linkedAnalysisId?: string;
  targetPersona: DesignPersona;
  budget: BudgetTier;
  metalFinish: MetalFinish;
  status: ProjectStatus;
  rooms: RoomResponse[];
  createdAt: string;
  updatedAt: string;
}

// Room API
export interface CreateRoomRequest {
  roomType: RoomType;
  name: string;
}

export interface UpdateRoomRequest {
  name?: string;
  widthFt?: number;
  lengthFt?: number;
  heightFt?: number;
}

export interface RoomResponse {
  id: string;
  projectId: string;
  roomType: RoomType;
  name: string;
  widthFt?: number;
  lengthFt?: number;
  heightFt?: number;
  sqft?: number;
  originalPhotos: string[];
  photoAnalysis?: PhotoAnalysis;
  renderedImages?: string[];
  selectedRender?: number;
  styleNotes?: string;
  generationStatus: GenerationStatus;
  generationError?: string;
  products: MatchedProduct[];
  createdAt: string;
  updatedAt: string;
}

// Upload API
export interface UploadResponse {
  success: boolean;
  urls?: string[];
  error?: string;
}

// Generation API
export interface GenerateDesignRequest {
  roomId: string;
  regenerate?: boolean;
}

export interface GenerateDesignResponse {
  success: boolean;
  jobId?: string;
  status?: GenerationStatus;
  error?: string;
}

// Cart API
export interface AddToCartRequest {
  productId: string;
  quantity?: number;
  notes?: string;
}

export interface UpdateCartItemRequest {
  quantity?: number;
  notes?: string;
}

// Finish Schedule API
export interface GenerateScheduleRequest {
  includeAlternatives?: boolean;
}

export interface ScheduleResponse {
  success: boolean;
  data?: FinishScheduleData;
  pdfUrl?: string;
  error?: string;
}

// ============================================
// UI Component Props Types
// ============================================

export interface PersonaCardProps {
  persona: PersonaProfile;
  selected: boolean;
  onSelect: () => void;
}

export interface BudgetSelectorProps {
  value: BudgetTier;
  onChange: (budget: BudgetTier) => void;
}

export interface RoomTypeSelectorProps {
  selectedTypes: RoomType[];
  onChange: (types: RoomType[]) => void;
  maxRooms?: number;
}

export interface PhotoUploaderProps {
  roomId: string;
  existingPhotos: string[];
  onUpload: (files: File[]) => Promise<void>;
  onRemove: (url: string) => Promise<void>;
  maxPhotos?: number;
}

export interface RenderViewerProps {
  images: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  products?: MatchedProduct[];
  onProductClick?: (product: MatchedProduct) => void;
}

export interface ProductOverlayProps {
  product: MatchedProduct;
  onAddToCart: () => void;
  onViewAlternatives: () => void;
}

// ============================================
// Utility Types
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export type ApiResult<T> = Promise<ApiResponse<T>>;

// Budget multipliers for product pricing
export const BUDGET_MULTIPLIERS: Record<BudgetTier, { min: number; max: number }> = {
  budget: { min: 0.5, max: 1.0 },
  mid: { min: 1.0, max: 2.0 },
  luxury: { min: 2.0, max: 5.0 },
};

// Room type display names
export const ROOM_TYPE_LABELS: Record<RoomType, string> = {
  living: "Living Room",
  bedroom: "Bedroom",
  kitchen: "Kitchen",
  bathroom: "Bathroom",
  office: "Home Office",
  dining: "Dining Room",
};

// Metal finish display names
export const METAL_FINISH_LABELS: Record<MetalFinish, string> = {
  brushed_gold: "Brushed Gold",
  matte_black: "Matte Black",
  chrome: "Chrome",
  brushed_nickel: "Brushed Nickel",
  oil_rubbed_bronze: "Oil Rubbed Bronze",
};

// Retailer display names and colors
export const RETAILER_INFO: Record<Retailer, { name: string; color: string }> = {
  amazon: { name: "Amazon", color: "#FF9900" },
  wayfair: { name: "Wayfair", color: "#7B2D8E" },
  west_elm: { name: "West Elm", color: "#1C1C1C" },
  cb2: { name: "CB2", color: "#000000" },
  target: { name: "Target", color: "#CC0000" },
  ikea: { name: "IKEA", color: "#0051BA" },
  pottery_barn: { name: "Pottery Barn", color: "#5C4033" },
  crate_barrel: { name: "Crate & Barrel", color: "#1A1A1A" },
};
