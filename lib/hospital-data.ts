import { Hospital, HospitalProximity } from './types';

// Major Austin area hospitals - primary targets for travel nurse MTR
export const AUSTIN_HOSPITALS: Hospital[] = [
  {
    name: "Dell Seton Medical Center",
    address: "1500 Red River St, Austin, TX 78701",
    latitude: 30.2752,
    longitude: -97.7323,
    type: "major",
  },
  {
    name: "St. David's Medical Center",
    address: "919 E 32nd St, Austin, TX 78705",
    latitude: 30.2969,
    longitude: -97.7247,
    type: "major",
  },
  {
    name: "Ascension Seton Medical Center Austin",
    address: "1201 W 38th St, Austin, TX 78705",
    latitude: 30.3067,
    longitude: -97.7481,
    type: "major",
  },
  {
    name: "St. David's South Austin Medical Center",
    address: "901 W Ben White Blvd, Austin, TX 78704",
    latitude: 30.2260,
    longitude: -97.7706,
    type: "major",
  },
  {
    name: "St. David's North Austin Medical Center",
    address: "12221 N Mopac Expy, Austin, TX 78758",
    latitude: 30.4176,
    longitude: -97.7057,
    type: "major",
  },
  {
    name: "Baylor Scott & White Medical Center - Lakeway",
    address: "100 Medical Pkwy, Lakeway, TX 78738",
    latitude: 30.3544,
    longitude: -97.9862,
    type: "regional",
  },
  {
    name: "Dell Children's Medical Center",
    address: "4900 Mueller Blvd, Austin, TX 78723",
    latitude: 30.2984,
    longitude: -97.7038,
    type: "specialty",
  },
  {
    name: "Heart Hospital of Austin",
    address: "3801 N Lamar Blvd, Austin, TX 78756",
    latitude: 30.3128,
    longitude: -97.7503,
    type: "specialty",
  },
  {
    name: "Ascension Seton Northwest",
    address: "11113 Research Blvd, Austin, TX 78759",
    latitude: 30.3975,
    longitude: -97.7486,
    type: "regional",
  },
  {
    name: "St. David's Round Rock Medical Center",
    address: "2400 Round Rock Ave, Round Rock, TX 78681",
    latitude: 30.5147,
    longitude: -97.6785,
    type: "major",
  },
];

// Calculate distance between two coordinates in miles
function calculateDistanceMiles(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 3959; // Earth's radius in miles
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}

export function findNearestHospitals(
  latitude: number,
  longitude: number,
  count: number = 3
): HospitalProximity[] {
  const hospitalsWithDistance = AUSTIN_HOSPITALS.map(hospital => ({
    hospital,
    distanceMiles: calculateDistanceMiles(
      latitude,
      longitude,
      hospital.latitude,
      hospital.longitude
    ),
  }));

  // Sort by distance and return the nearest ones
  return hospitalsWithDistance
    .sort((a, b) => a.distanceMiles - b.distanceMiles)
    .slice(0, count);
}

export function generateLocationContext(
  nearestHospitals: HospitalProximity[]
): string {
  if (nearestHospitals.length === 0) {
    return "Property location analysis unavailable.";
  }

  const nearest = nearestHospitals[0];
  const distance = nearest.distanceMiles;

  if (distance <= 1) {
    return `This property is ${distance.toFixed(1)} miles from ${nearest.hospital.name} — Prime Nurse Territory.`;
  } else if (distance <= 3) {
    return `This property is ${distance.toFixed(1)} miles from ${nearest.hospital.name} — Good proximity for healthcare workers.`;
  } else if (distance <= 5) {
    return `This property is ${distance.toFixed(1)} miles from ${nearest.hospital.name} — Reasonable commute for healthcare workers.`;
  } else {
    return `This property is ${distance.toFixed(1)} miles from the nearest major hospital (${nearest.hospital.name}). Consider proximity to employer facilities.`;
  }
}
