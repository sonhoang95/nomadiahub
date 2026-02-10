import { STRPermit, SpacingAudit } from "./types";

// Austin Open Data Portal - Short Term Rental permits
// API Documentation: https://dev.socrata.com/foundry/data.austintexas.gov/2fah-4p7e
// Note: This dataset only contains addresses, not coordinates
const AUSTIN_STR_API = "https://data.austintexas.gov/resource/2fah-4p7e.json";

interface AustinSTRRecord {
  case_number: string;
  str_type: string;
  prop_address: string;
  prop_city: string;
  prop_state: string;
  prop_zip: string;
  council_district: string;
}

// Convert feet to miles for display
export function feetToMiles(feet: number): number {
  return feet / 5280;
}

export async function fetchSTRPermitsByZip(zipCode: string): Promise<STRPermit[]> {
  try {
    const appToken = process.env.AUSTIN_DATA_APP_TOKEN;

    const query = new URLSearchParams({
      prop_zip: zipCode,
      $limit: "500",
    });

    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (appToken) {
      headers["X-App-Token"] = appToken;
    }

    const response = await fetch(`${AUSTIN_STR_API}?${query}`, { headers });

    if (!response.ok) {
      console.error("Austin Open Data API error:", response.status);
      return [];
    }

    const data: AustinSTRRecord[] = await response.json();

    return data.map((record) => ({
      permitNumber: record.case_number,
      address: `${record.prop_address}, ${record.prop_city}, ${record.prop_state} ${record.prop_zip}`,
      latitude: 0, // Not available in this dataset
      longitude: 0,
      licenseType: record.str_type,
    }));
  } catch (error) {
    console.error("Error fetching STR permits:", error);
    return [];
  }
}

export async function fetchNearbySTRPermits(
  _latitude: number,
  _longitude: number,
  _radiusFeet: number = 2000,
): Promise<STRPermit[]> {
  // The Austin STR dataset doesn't have coordinates, so we can't do precise
  // geospatial queries. Return empty array - spacing audit will handle this.
  return [];
}

export async function performSpacingAudit(
  _latitude: number,
  _longitude: number,
  zipCode?: string,
): Promise<SpacingAudit> {
  // The Austin Open Data STR dataset (2fah-4p7e) doesn't include coordinates,
  // so we can't perform precise distance-based spacing audits.
  // We can only provide context about STRs in the same zip code.

  let nearbyCount = 0;
  let permits: STRPermit[] = [];

  if (zipCode) {
    permits = await fetchSTRPermitsByZip(zipCode);
    nearbyCount = permits.length;
  }

  // Since we can't calculate distances, we return a cautionary result
  return {
    passed: true, // Can't definitively fail without distance data
    nearestSTRDistance: null,
    nearbySTRCount: nearbyCount,
    nearbySTRs: permits.slice(0, 5),
    message: nearbyCount > 0
      ? `Found ${nearbyCount} licensed STR(s) in zip code ${zipCode}. Manual verification of 1,000 ft spacing rule recommended.`
      : "Unable to verify STR spacing. Check Austin's STR map for precise locations.",
  };
}
