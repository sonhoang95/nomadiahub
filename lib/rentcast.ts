import { PropertyData, PropertyInfo, RentalEstimates } from "./types";

const RENTCAST_API_URL = "https://api.rentcast.io/v1";

interface TaxAssessment {
  year: number;
  value: number;
  land: number;
  improvements: number;
}

interface PropertyTax {
  year: number;
  total: number;
}

interface RentCastPropertyResponse {
  id: string;
  formattedAddress: string;
  addressLine1: string;
  city: string;
  state: string;
  zipCode: string;
  county: string;
  latitude: number;
  longitude: number;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  squareFootage: number;
  lotSize: number;
  yearBuilt: number;
  assessorID: string;
  lastSaleDate: string;
  lastSalePrice: number;
  ownerOccupied: boolean;
  taxAssessments?: Record<string, TaxAssessment>;
  propertyTaxes?: Record<string, PropertyTax>;
  hoa?: {
    fee: number;
  };
}

function getLatestTaxAssessment(
  taxAssessments?: Record<string, TaxAssessment>,
): number {
  if (!taxAssessments || Object.keys(taxAssessments).length === 0) {
    return 0;
  }
  const years = Object.keys(taxAssessments)
    .map(Number)
    .sort((a, b) => b - a);
  const latestYear = years[0].toString();
  return taxAssessments[latestYear]?.value || 0;
}

function getLatestPropertyTax(
  propertyTaxes?: Record<string, PropertyTax>,
): number {
  if (!propertyTaxes || Object.keys(propertyTaxes).length === 0) {
    return 0;
  }
  const years = Object.keys(propertyTaxes)
    .map(Number)
    .sort((a, b) => b - a);
  const latestYear = years[0].toString();
  return propertyTaxes[latestYear]?.total || 0;
}

interface RentCastRentEstimateResponse {
  rent: number;
  rentRangeLow: number;
  rentRangeHigh: number;
}

async function fetchWithAuth(endpoint: string): Promise<Response> {
  const apiKey = process.env.RENTCAST_API_KEY;
  if (!apiKey) {
    throw new Error("RENTCAST_API_KEY is not configured");
  }

  return fetch(`${RENTCAST_API_URL}${endpoint}`, {
    headers: {
      "X-Api-Key": apiKey,
      "Content-Type": "application/json",
    },
  });
}

export async function getPropertyByAddress(
  address: string,
): Promise<PropertyData> {
  const encodedAddress = encodeURIComponent(address);
  const response = await fetchWithAuth(`/properties?address=${encodedAddress}`);

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`RentCast property lookup failed: ${error}`);
  }

  const data: RentCastPropertyResponse[] = await response.json();

  if (!data || data.length === 0) {
    throw new Error("No property found for the given address");
  }

  const property = data[0];

  // Get latest tax assessment value (used as estimated value)
  const latestTaxAssessment = getLatestTaxAssessment(property.taxAssessments);

  // Get latest annual property taxes
  const latestAnnualTaxes = getLatestPropertyTax(property.propertyTaxes);

  // Use last sale price if available, otherwise fall back to tax assessment
  const estimatedValue = property.lastSalePrice || latestTaxAssessment;

  // Calculate monthly taxes from actual property taxes if available, otherwise estimate
  const monthlyTaxes =
    latestAnnualTaxes > 0
      ? Math.round(latestAnnualTaxes / 12)
      : Math.round((latestTaxAssessment * 0.025) / 12); // Fallback: ~2.5% TX rate

  return {
    address: property.formattedAddress,
    city: property.city,
    state: property.state,
    zipCode: property.zipCode,
    latitude: property.latitude,
    longitude: property.longitude,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    squareFootage: property.squareFootage,
    yearBuilt: property.yearBuilt,
    propertyType: property.propertyType,
    estimatedValue,
    taxAssessment: latestTaxAssessment,
    monthlyTaxes,
    hoa: property.hoa?.fee || 0,
  };
}

export async function getRentEstimate(
  address: string,
  bedrooms: number,
  bathrooms: number,
  squareFootage: number,
): Promise<RentalEstimates> {
  const params = new URLSearchParams({
    address,
    bedrooms: bedrooms.toString(),
    bathrooms: bathrooms.toString(),
    squareFootage: squareFootage.toString(),
    propertyType: "Single Family",
  });

  const response = await fetchWithAuth(`/avm/rent/long-term?${params}`);

  if (!response.ok) {
    // If rent estimate fails, provide fallback estimates based on bedrooms
    const baselines: Record<number, number> = {
      1: 1200,
      2: 1600,
      3: 2000,
      4: 2500,
      5: 3000,
    };
    const baseRent = baselines[bedrooms] || 2000;

    return {
      rentEstimate: baseRent,
      rentRangeLow: Math.round(baseRent * 0.85),
      rentRangeHigh: Math.round(baseRent * 1.15),
    };
  }

  const data: RentCastRentEstimateResponse = await response.json();

  return {
    rentEstimate: data.rent,
    rentRangeLow: data.rentRangeLow,
    rentRangeHigh: data.rentRangeHigh,
  };
}

export async function getPropertyWithRent(address: string): Promise<PropertyInfo> {
  const propertyData = await getPropertyByAddress(address);

  const rentalEstimates = await getRentEstimate(
    propertyData.address,
    propertyData.bedrooms,
    propertyData.bathrooms,
    propertyData.squareFootage,
  );

  return {
    ...propertyData,
    rentalEstimates,
  };
}
