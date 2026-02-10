'use client';

import { HospitalProximity } from '@/lib/types';
import { generateLocationContext } from '@/lib/hospital-data';
import { MapPin, Stethoscope } from 'lucide-react';

interface LogicStatementProps {
  nearestHospitals: HospitalProximity[];
  address: string;
}

export function LogicStatement({ nearestHospitals, address }: LogicStatementProps) {
  const statement = generateLocationContext(nearestHospitals);
  const nearest = nearestHospitals[0];
  const isPrimeLocation = nearest && nearest.distanceMiles <= 3;

  return (
    <div className={`
      p-6 rounded-xl border-l-4
      ${isPrimeLocation
        ? 'bg-emerald-500/10 border-emerald-500'
        : 'bg-gray-800/50 border-gray-600'
      }
    `}>
      <div className="flex items-start gap-4">
        <div className={`
          p-2 rounded-lg
          ${isPrimeLocation ? 'bg-emerald-500/20' : 'bg-gray-700'}
        `}>
          {isPrimeLocation ? (
            <Stethoscope className="w-6 h-6 text-emerald-400" />
          ) : (
            <MapPin className="w-6 h-6 text-gray-400" />
          )}
        </div>
        <div>
          <p className="text-lg text-white font-medium mb-1">
            {statement}
          </p>
          <p className="text-sm text-gray-500">
            {address}
          </p>
        </div>
      </div>
    </div>
  );
}
