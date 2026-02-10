// Parse Zillow and Redfin URLs to extract address

interface ParsedAddress {
  success: boolean;
  address?: string;
  error?: string;
}

// Zillow URL format examples:
// https://www.zillow.com/homedetails/123-Main-St-Austin-TX-78701/12345678_zpid/
// https://www.zillow.com/homes/123-Main-St-Austin-TX-78701_rb/

function parseZillowUrl(url: string): ParsedAddress {
  try {
    const urlObj = new URL(url);
    const pathname = urlObj.pathname;

    // Match homedetails pattern
    const homeDetailsMatch = pathname.match(/\/homedetails\/([^/]+)\/\d+_zpid/);
    if (homeDetailsMatch) {
      const addressSlug = homeDetailsMatch[1];
      return {
        success: true,
        address: slugToAddress(addressSlug),
      };
    }

    // Match homes pattern
    const homesMatch = pathname.match(/\/homes\/([^/]+)_rb/);
    if (homesMatch) {
      const addressSlug = homesMatch[1];
      return {
        success: true,
        address: slugToAddress(addressSlug),
      };
    }

    return {
      success: false,
      error: 'Could not parse Zillow URL format',
    };
  } catch {
    return {
      success: false,
      error: 'Invalid Zillow URL',
    };
  }
}

// Redfin URL format examples:
// https://www.redfin.com/TX/Austin/123-Main-St-78701/home/12345678
// https://www.redfin.com/TX/Austin/123-Main-St-78701/unit-A/home/12345678

function parseRedfinUrl(url: string): ParsedAddress {
  try {
    const urlObj = new URL(url);
    const pathname = urlObj.pathname;

    // Match Redfin pattern: /STATE/CITY/ADDRESS-ZIP/home/ID
    const match = pathname.match(/\/([A-Z]{2})\/([^/]+)\/([^/]+)(?:\/unit-[^/]+)?\/home\/\d+/i);
    if (match) {
      const state = match[1].toUpperCase();
      const city = match[2].replace(/-/g, ' ');
      const addressPart = match[3];

      // Extract street address and zip from the address part
      const addressMatch = addressPart.match(/(.+)-(\d{5})$/);
      if (addressMatch) {
        const street = addressMatch[1].replace(/-/g, ' ');
        const zip = addressMatch[2];
        return {
          success: true,
          address: `${street}, ${city}, ${state} ${zip}`,
        };
      }
    }

    return {
      success: false,
      error: 'Could not parse Redfin URL format',
    };
  } catch {
    return {
      success: false,
      error: 'Invalid Redfin URL',
    };
  }
}

function slugToAddress(slug: string): string {
  // Convert URL slug like "123-Main-St-Austin-TX-78701" to "123 Main St, Austin, TX 78701"
  const parts = slug.split('-');

  // Find state abbreviation (2 uppercase letters followed by zip)
  let stateIndex = -1;
  for (let i = parts.length - 2; i >= 0; i--) {
    if (/^[A-Z]{2}$/i.test(parts[i]) && /^\d{5}$/.test(parts[i + 1])) {
      stateIndex = i;
      break;
    }
  }

  if (stateIndex === -1) {
    // Fallback: just replace hyphens with spaces
    return slug.replace(/-/g, ' ');
  }

  // Find city start (usually after street address, before state)
  // Look for common city position indicators
  let cityStartIndex = stateIndex - 1;

  // Common street suffixes that indicate end of street address
  const streetSuffixes = ['St', 'Ave', 'Blvd', 'Dr', 'Rd', 'Ln', 'Way', 'Ct', 'Pl', 'Cir', 'Trl'];

  for (let i = 0; i < stateIndex; i++) {
    if (streetSuffixes.some(suffix => parts[i].toLowerCase() === suffix.toLowerCase())) {
      cityStartIndex = i + 1;
      break;
    }
  }

  const streetParts = parts.slice(0, cityStartIndex);
  const cityParts = parts.slice(cityStartIndex, stateIndex);
  const state = parts[stateIndex].toUpperCase();
  const zip = parts[stateIndex + 1];

  const street = streetParts.join(' ');
  const city = cityParts.join(' ');

  return `${street}, ${city}, ${state} ${zip}`;
}

function isUrl(input: string): boolean {
  try {
    new URL(input);
    return true;
  } catch {
    return false;
  }
}

function isZillowUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.includes('zillow.com');
  } catch {
    return false;
  }
}

function isRedfinUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.includes('redfin.com');
  } catch {
    return false;
  }
}

export function parsePropertyInput(input: string): ParsedAddress {
  const trimmedInput = input.trim();

  if (!trimmedInput) {
    return {
      success: false,
      error: 'Please enter a property address or listing URL',
    };
  }

  // Check if input is a URL
  if (isUrl(trimmedInput)) {
    if (isZillowUrl(trimmedInput)) {
      return parseZillowUrl(trimmedInput);
    }

    if (isRedfinUrl(trimmedInput)) {
      return parseRedfinUrl(trimmedInput);
    }

    return {
      success: false,
      error: 'Please enter a Zillow or Redfin URL, or a property address',
    };
  }

  // Assume it's a raw address
  // Basic validation: should have at least some address-like content
  if (trimmedInput.length < 10) {
    return {
      success: false,
      error: 'Please enter a complete property address',
    };
  }

  return {
    success: true,
    address: trimmedInput,
  };
}
