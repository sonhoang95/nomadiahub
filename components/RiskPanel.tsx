'use client';

import { SpacingAudit, HOADetection, HospitalProximity } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  MapPin,
  Building2,
  FileWarning
} from 'lucide-react';

interface RiskPanelProps {
  spacing: SpacingAudit;
  hoa: HOADetection;
  hospitals: HospitalProximity[];
}

export function RiskPanel({ spacing, hoa, hospitals }: RiskPanelProps) {
  return (
    <div className="space-y-4">
      {/* Spacing Audit */}
      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gray-400" />
              STR Spacing Audit
            </CardTitle>
            <Badge variant={spacing.passed ? 'success' : 'danger'}>
              {spacing.passed ? 'PASSED' : 'FAILED'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3">
            {spacing.passed ? (
              <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
            )}
            <div>
              <p className="text-gray-300">{spacing.message}</p>
              {spacing.nearbySTRCount > 0 && (
                <p className="text-sm text-gray-500 mt-1">
                  {spacing.nearbySTRCount} licensed STR(s) in the area
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* HOA Detection */}
      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileWarning className="w-5 h-5 text-gray-400" />
              HOA & Restrictions
            </CardTitle>
            <Badge
              variant={
                hoa.riskLevel === 'high' ? 'danger' :
                hoa.riskLevel === 'medium' ? 'warning' :
                hoa.riskLevel === 'low' ? 'info' : 'success'
              }
            >
              {hoa.riskLevel === 'none' ? 'CLEAR' : hoa.riskLevel.toUpperCase() + ' RISK'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3">
            {hoa.riskLevel === 'high' && (
              <XCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
            )}
            {hoa.riskLevel === 'medium' && (
              <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
            )}
            {(hoa.riskLevel === 'low' || hoa.riskLevel === 'none') && (
              <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
            )}
            <div>
              <p className="text-gray-300">{hoa.message}</p>
              {hoa.matchedPhrases.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {hoa.matchedPhrases.map((phrase, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 bg-gray-700 rounded text-gray-400"
                    >
                      {phrase}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hospital Proximity */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-gray-400" />
            Nearest Hospitals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {hospitals.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 border-b border-gray-700/50 last:border-0"
              >
                <div>
                  <p className="text-gray-300 font-medium">{item.hospital.name}</p>
                  <p className="text-sm text-gray-500">{item.hospital.type}</p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    item.distanceMiles <= 3 ? 'text-emerald-400' :
                    item.distanceMiles <= 5 ? 'text-yellow-400' : 'text-gray-400'
                  }`}>
                    {item.distanceMiles.toFixed(1)} mi
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
