import { HOADetection } from './types';

// Keywords and phrases that indicate HOA or rental restrictions
const RESTRICTION_PATTERNS = [
  // Direct rental restrictions
  { pattern: /no\s+short[\s-]?term\s+rentals?/i, weight: 3, label: "No Short Term Rentals" },
  { pattern: /no\s+str/i, weight: 3, label: "No STR" },
  { pattern: /no\s+airbnb/i, weight: 3, label: "No Airbnb" },
  { pattern: /no\s+vrbo/i, weight: 3, label: "No VRBO" },
  { pattern: /rental\s+restrictions?/i, weight: 2, label: "Rental Restrictions" },
  { pattern: /leasing\s+restrictions?/i, weight: 2, label: "Leasing Restrictions" },
  { pattern: /minimum\s+lease/i, weight: 2, label: "Minimum Lease Requirement" },
  { pattern: /12[\s-]?month\s+minimum/i, weight: 2, label: "12-Month Minimum Lease" },
  { pattern: /one[\s-]?year\s+minimum/i, weight: 2, label: "One Year Minimum Lease" },

  // Explicit permission (positive - reduces concern)
  { pattern: /strs?\s+allowed/i, weight: -2, label: "STR Allowed" },
  { pattern: /short[\s-]?term\s+rentals?\s+allowed/i, weight: -2, label: "Short Term Rentals Allowed" },
  { pattern: /no\s+rental\s+restrictions?/i, weight: -2, label: "No Rental Restrictions" },
  { pattern: /investor[\s-]?friendly/i, weight: -1, label: "Investor Friendly" },
];

interface HOADetectionOptions {
  description?: string;
  hoaFee?: number;
  propertyType?: string;
}

export function detectHOARestrictions(
  descriptionOrOptions: string | HOADetectionOptions
): HOADetection {
  // Handle both old string-only signature and new options object
  const options: HOADetectionOptions =
    typeof descriptionOrOptions === "string"
      ? { description: descriptionOrOptions }
      : descriptionOrOptions;

  const { description, hoaFee = 0, propertyType } = options;

  const matchedPhrases: string[] = [];
  let totalWeight = 0;

  // Primary signal: HOA fee from property data
  const hasHOAFee = hoaFee > 0;

  if (hasHOAFee) {
    matchedPhrases.push(`HOA Fee: $${hoaFee}/mo`);
    totalWeight += 1; // HOA exists, but doesn't mean restrictions
  }

  // Secondary signal: Property type (condos almost always have HOAs)
  const isCondo =
    propertyType?.toLowerCase().includes("condo") ||
    propertyType?.toLowerCase().includes("townhouse");

  if (isCondo && !hasHOAFee) {
    matchedPhrases.push("Condo/Townhouse (likely has HOA)");
    totalWeight += 1;
  }

  // Tertiary signal: Listing description analysis (if available)
  if (description && description.trim().length > 0) {
    for (const { pattern, weight, label } of RESTRICTION_PATTERNS) {
      if (pattern.test(description)) {
        matchedPhrases.push(label);
        totalWeight += weight;
      }
    }
  }

  // Determine risk level based on weighted score
  let riskLevel: HOADetection["riskLevel"];
  let hasRestrictions: boolean;
  let message: string;

  if (totalWeight >= 3) {
    riskLevel = "high";
    hasRestrictions = true;
    message =
      "High risk: Found explicit rental restrictions. Verify STR eligibility before proceeding.";
  } else if (totalWeight >= 2) {
    riskLevel = "medium";
    hasRestrictions = true;
    message =
      "Medium risk: HOA present. Review HOA documents for rental restrictions before proceeding.";
  } else if (hasHOAFee || isCondo) {
    riskLevel = "low";
    hasRestrictions = false;
    message = hasHOAFee
      ? `HOA present ($${hoaFee}/mo). Most HOAs allow MTR, but verify CC&Rs for any rental restrictions.`
      : "Property type typically has HOA. Verify CC&Rs for any rental restrictions.";
  } else if (totalWeight < 0) {
    riskLevel = "none";
    hasRestrictions = false;
    message = "Low risk: Listing indicates rental-friendly terms.";
  } else {
    riskLevel = "none";
    hasRestrictions = false;
    message = "No HOA detected. Verify with title company during due diligence.";
  }

  return {
    hasRestrictions,
    riskLevel,
    matchedPhrases,
    message,
  };
}
