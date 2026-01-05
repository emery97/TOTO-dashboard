import { useState } from 'react';
import { X, AlertCircle, Users } from 'lucide-react';

type RiskLevel = 'low' | 'medium' | 'high';

interface PlanningArea {
  id: string;
  name: string;
  seniors: number;
  flagged: number;
  riskLevel: RiskLevel;
  workers: string[];
  region: string;
  path: string;
  labelX: number;
  labelY: number;
}

// Accurate Singapore Planning Areas with proper geographical boundaries
const planningAreas: PlanningArea[] = [
  // NORTH REGION
  {
    id: 'woodlands',
    name: 'Woodlands',
    seniors: 87,
    flagged: 3,
    riskLevel: 'low',
    workers: ['Sarah Tan', 'John Lim'],
    region: 'North',
    path: 'M25,5 L35,4 L45,5 L48,8 L48,12 L45,15 L35,16 L28,14 L25,10 Z',
    labelX: 36,
    labelY: 10
  },
  {
    id: 'sembawang',
    name: 'Sembawang',
    seniors: 65,
    flagged: 2,
    riskLevel: 'low',
    workers: ['Sarah Tan'],
    region: 'North',
    path: 'M48,8 L55,7 L62,8 L64,11 L62,14 L55,15 L48,12 Z',
    labelX: 56,
    labelY: 11
  },
  {
    id: 'yishun',
    name: 'Yishun',
    seniors: 92,
    flagged: 5,
    riskLevel: 'medium',
    workers: ['Sarah Tan'],
    region: 'North',
    path: 'M35,16 L45,15 L55,15 L58,18 L58,23 L50,25 L40,24 L35,20 Z',
    labelX: 46,
    labelY: 20
  },
  {
    id: 'simpang',
    name: 'Simpang',
    seniors: 45,
    flagged: 1,
    riskLevel: 'low',
    workers: ['John Lim'],
    region: 'North',
    path: 'M58,18 L62,14 L68,15 L70,18 L68,22 L62,23 L58,23 Z',
    labelX: 64,
    labelY: 19
  },

  // NORTH EAST REGION
  {
    id: 'sengkang',
    name: 'Sengkang',
    seniors: 88,
    flagged: 4,
    riskLevel: 'low',
    workers: ['Rachel Ng'],
    region: 'North East',
    path: 'M68,22 L75,20 L82,21 L85,24 L82,28 L75,28 L70,26 Z',
    labelX: 77,
    labelY: 25
  },
  {
    id: 'punggol',
    name: 'Punggol',
    seniors: 76,
    flagged: 3,
    riskLevel: 'low',
    workers: ['Rachel Ng'],
    region: 'North East',
    path: 'M82,21 L88,20 L92,21 L94,24 L92,27 L85,24 Z',
    labelX: 88,
    labelY: 24
  },
  {
    id: 'hougang',
    name: 'Hougang',
    seniors: 103,
    flagged: 6,
    riskLevel: 'medium',
    workers: ['Rachel Ng'],
    region: 'North East',
    path: 'M62,23 L68,22 L70,26 L72,30 L68,33 L62,32 L60,28 Z',
    labelX: 66,
    labelY: 28
  },
  {
    id: 'serangoon',
    name: 'Serangoon',
    seniors: 95,
    flagged: 2,
    riskLevel: 'low',
    workers: ['David Chen'],
    region: 'North East',
    path: 'M60,28 L62,32 L62,36 L58,38 L54,36 L54,32 L58,30 Z',
    labelX: 58,
    labelY: 34
  },
  {
    id: 'ang-mo-kio',
    name: 'Ang Mo Kio',
    seniors: 134,
    flagged: 7,
    riskLevel: 'medium',
    workers: ['Michael Lee'],
    region: 'North East',
    path: 'M50,25 L58,23 L62,23 L62,28 L58,30 L52,30 L48,28 Z',
    labelX: 55,
    labelY: 27
  },

  // EAST REGION
  {
    id: 'pasir-ris',
    name: 'Pasir Ris',
    seniors: 82,
    flagged: 4,
    riskLevel: 'medium',
    workers: ['Lisa Wong'],
    region: 'East',
    path: 'M82,28 L88,27 L92,29 L94,33 L90,37 L84,36 L80,33 Z',
    labelX: 87,
    labelY: 32
  },
  {
    id: 'tampines',
    name: 'Tampines',
    seniors: 142,
    flagged: 8,
    riskLevel: 'medium',
    workers: ['Lisa Wong'],
    region: 'East',
    path: 'M75,28 L82,28 L80,33 L78,38 L72,38 L70,34 L72,30 Z',
    labelX: 76,
    labelY: 34
  },
  {
    id: 'bedok',
    name: 'Bedok',
    seniors: 156,
    flagged: 12,
    riskLevel: 'high',
    workers: ['Rachel Ng', 'Lisa Wong'],
    region: 'East',
    path: 'M68,38 L72,38 L74,42 L72,48 L65,48 L62,44 L64,40 Z',
    labelX: 68,
    labelY: 44
  },
  {
    id: 'changi',
    name: 'Changi',
    seniors: 38,
    flagged: 1,
    riskLevel: 'low',
    workers: ['Lisa Wong'],
    region: 'East',
    path: 'M78,38 L84,36 L90,37 L92,40 L88,43 L80,43 L74,42 Z',
    labelX: 83,
    labelY: 40
  },

  // CENTRAL REGION
  {
    id: 'bishan',
    name: 'Bishan',
    seniors: 78,
    flagged: 2,
    riskLevel: 'low',
    workers: ['Michael Lee'],
    region: 'Central',
    path: 'M48,28 L52,30 L54,32 L52,36 L48,36 L46,32 Z',
    labelX: 50,
    labelY: 32
  },
  {
    id: 'toa-payoh',
    name: 'Toa Payoh',
    seniors: 121,
    flagged: 4,
    riskLevel: 'medium',
    workers: ['David Chen'],
    region: 'Central',
    path: 'M52,36 L54,32 L58,30 L62,32 L62,36 L58,38 L54,38 Z',
    labelX: 57,
    labelY: 35
  },
  {
    id: 'novena',
    name: 'Novena',
    seniors: 45,
    flagged: 1,
    riskLevel: 'low',
    workers: ['Michael Lee'],
    region: 'Central',
    path: 'M46,32 L48,36 L48,40 L44,40 L42,36 L44,32 Z',
    labelX: 45,
    labelY: 36
  },
  {
    id: 'kallang',
    name: 'Kallang',
    seniors: 67,
    flagged: 2,
    riskLevel: 'low',
    workers: ['David Chen'],
    region: 'Central',
    path: 'M52,38 L58,38 L60,42 L58,46 L52,46 L50,42 Z',
    labelX: 55,
    labelY: 42
  },
  {
    id: 'marine-parade',
    name: 'Marine Parade',
    seniors: 54,
    flagged: 3,
    riskLevel: 'low',
    workers: ['David Chen'],
    region: 'Central',
    path: 'M58,42 L62,40 L64,44 L62,48 L58,48 L58,46 Z',
    labelX: 60,
    labelY: 45
  },
  {
    id: 'geylang',
    name: 'Geylang',
    seniors: 61,
    flagged: 3,
    riskLevel: 'medium',
    workers: ['David Chen'],
    region: 'Central',
    path: 'M58,38 L62,36 L64,40 L62,44 L60,42 Z',
    labelX: 61,
    labelY: 40
  },
  {
    id: 'bukit-merah',
    name: 'Bukit Merah',
    seniors: 67,
    flagged: 2,
    riskLevel: 'low',
    workers: ['Emma Tan'],
    region: 'Central',
    path: 'M44,44 L48,42 L52,42 L52,48 L48,50 L44,48 Z',
    labelX: 48,
    labelY: 46
  },
  {
    id: 'queenstown',
    name: 'Queenstown',
    seniors: 52,
    flagged: 2,
    riskLevel: 'low',
    workers: ['Emma Tan'],
    region: 'Central',
    path: 'M40,44 L44,44 L44,48 L42,52 L38,52 L36,48 Z',
    labelX: 40,
    labelY: 48
  },
  {
    id: 'bukit-timah',
    name: 'Bukit Timah',
    seniors: 58,
    flagged: 1,
    riskLevel: 'low',
    workers: ['Emma Tan'],
    region: 'Central',
    path: 'M36,36 L40,34 L44,36 L44,40 L40,42 L36,40 Z',
    labelX: 40,
    labelY: 38
  },

  // WEST REGION
  {
    id: 'choa-chu-kang',
    name: 'Choa Chu Kang',
    seniors: 64,
    flagged: 1,
    riskLevel: 'low',
    workers: ['Sarah Tan'],
    region: 'West',
    path: 'M28,24 L35,22 L40,24 L42,28 L38,32 L32,32 L28,28 Z',
    labelX: 35,
    labelY: 28
  },
  {
    id: 'bukit-panjang',
    name: 'Bukit Panjang',
    seniors: 71,
    flagged: 3,
    riskLevel: 'medium',
    workers: ['James Koh'],
    region: 'West',
    path: 'M38,32 L42,28 L46,30 L46,34 L42,36 L38,34 Z',
    labelX: 42,
    labelY: 32
  },
  {
    id: 'bukit-batok',
    name: 'Bukit Batok',
    seniors: 71,
    flagged: 2,
    riskLevel: 'low',
    workers: ['James Koh'],
    region: 'West',
    path: 'M32,32 L38,32 L38,38 L34,40 L30,38 L30,34 Z',
    labelX: 34,
    labelY: 36
  },
  {
    id: 'jurong-west',
    name: 'Jurong West',
    seniors: 98,
    flagged: 3,
    riskLevel: 'low',
    workers: ['James Koh'],
    region: 'West',
    path: 'M10,38 L18,36 L24,38 L26,44 L22,50 L16,50 L10,46 Z',
    labelX: 18,
    labelY: 44
  },
  {
    id: 'jurong-east',
    name: 'Jurong East',
    seniors: 89,
    flagged: 4,
    riskLevel: 'medium',
    workers: ['James Koh'],
    region: 'West',
    path: 'M24,38 L30,38 L32,42 L32,48 L28,52 L22,50 L26,44 Z',
    labelX: 28,
    labelY: 45
  },
  {
    id: 'clementi',
    name: 'Clementi',
    seniors: 76,
    flagged: 1,
    riskLevel: 'low',
    workers: ['Emma Tan'],
    region: 'West',
    path: 'M32,42 L36,40 L38,44 L38,50 L34,52 L32,48 Z',
    labelX: 35,
    labelY: 46
  },
  {
    id: 'pioneer',
    name: 'Pioneer',
    seniors: 42,
    flagged: 1,
    riskLevel: 'low',
    workers: ['James Koh'],
    region: 'West',
    path: 'M4,42 L10,40 L10,46 L8,52 L4,52 L2,48 Z',
    labelX: 7,
    labelY: 46
  },
  {
    id: 'tuas',
    name: 'Tuas',
    seniors: 28,
    flagged: 1,
    riskLevel: 'low',
    workers: ['James Koh'],
    region: 'West',
    path: 'M2,48 L4,52 L4,58 L2,60 L0,58 L0,50 Z',
    labelX: 2,
    labelY: 54
  },
];

function getRiskColor(risk: RiskLevel): string {
  switch (risk) {
    case 'high': return '#ef4444';
    case 'medium': return '#f59e0b';
    case 'low': return '#10b981';
  }
}

function getRiskFillColor(risk: RiskLevel): string {
  switch (risk) {
    case 'high': return '#fca5a5';
    case 'medium': return '#fde68a';
    case 'low': return '#86efac';
  }
}

export function SingaporeMap() {
  const [selectedArea, setSelectedArea] = useState<PlanningArea | null>(null);
  const [hoveredArea, setHoveredArea] = useState<string | null>(null);

  return (
    <div className="p-8 h-full flex gap-6">
      {/* Map Area */}
      <div className="flex-1 bg-white rounded-lg border border-slate-200 p-6">
        <h2 className="mb-4">Singapore Regional View</h2>
        <p className="text-slate-600 mb-6">Click on a planning area to view details and assigned workers</p>
        
        {/* Legend */}
        <div className="flex items-center gap-6 mb-6 p-4 bg-slate-50 rounded-lg">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-emerald-300"></div>
            <span className="text-sm text-slate-600">Low Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-amber-300"></div>
            <span className="text-sm text-slate-600">Medium Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-red-300"></div>
            <span className="text-sm text-slate-600">High Risk</span>
          </div>
        </div>

        {/* Map Container */}
        <div className="relative w-full border border-slate-200 rounded-lg overflow-hidden bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50">
          {/* SVG Map */}
          <svg viewBox="0 0 100 70" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Water/Sea background */}
            <defs>
              <linearGradient id="seaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#e0f2fe', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#bae6fd', stopOpacity: 1 }} />
              </linearGradient>
              
              <filter id="areaShadow">
                <feDropShadow dx="0" dy="1" stdDeviation="0.5" floodOpacity="0.1"/>
              </filter>
            </defs>
            
            {/* Sea background */}
            <rect x="0" y="0" width="100" height="70" fill="url(#seaGradient)"/>
            
            {/* Planning Areas grouped by region */}
            <g id="planningAreas">
              {planningAreas.map((area) => (
                <g key={area.id}>
                  {/* Area polygon */}
                  <path
                    d={area.path}
                    fill={getRiskFillColor(area.riskLevel)}
                    stroke={hoveredArea === area.id ? '#0f172a' : '#64748b'}
                    strokeWidth={hoveredArea === area.id ? '0.6' : '0.3'}
                    className="cursor-pointer transition-all duration-200"
                    style={{
                      filter: hoveredArea === area.id ? 'url(#areaShadow) brightness(1.05)' : 'url(#areaShadow)',
                      opacity: hoveredArea === area.id ? 0.95 : 0.85
                    }}
                    onClick={() => setSelectedArea(area)}
                    onMouseEnter={() => setHoveredArea(area.id)}
                    onMouseLeave={() => setHoveredArea(null)}
                  />
                  
                  {/* Area label */}
                  <text
                    x={area.labelX}
                    y={area.labelY}
                    textAnchor="middle"
                    fontSize="2.2"
                    fontWeight="500"
                    fill="#1e293b"
                    className="pointer-events-none select-none"
                    style={{ 
                      paintOrder: 'stroke',
                      stroke: 'white',
                      strokeWidth: '0.4px',
                      strokeLinejoin: 'round'
                    }}
                  >
                    {area.name}
                  </text>
                  
                  {/* High risk indicator */}
                  {area.flagged > 8 && (
                    <g>
                      <circle
                        cx={area.labelX}
                        cy={area.labelY + 3.5}
                        r="1.8"
                        fill={getRiskColor(area.riskLevel)}
                        stroke="white"
                        strokeWidth="0.3"
                      />
                      <text
                        x={area.labelX}
                        y={area.labelY + 4.5}
                        textAnchor="middle"
                        fontSize="1.8"
                        fontWeight="700"
                        fill="white"
                        className="pointer-events-none select-none"
                      >
                        !
                      </text>
                    </g>
                  )}
                </g>
              ))}
            </g>

            {/* Region Labels - subtle overlay */}
            <g id="regionLabels" opacity="0.3">
              <text x="36" y="15" textAnchor="middle" fontSize="3.5" fontWeight="600" fill="#4c1d95">NORTH</text>
              <text x="70" y="28" textAnchor="middle" fontSize="3.5" fontWeight="600" fill="#831843">NORTH EAST</text>
              <text x="80" y="42" textAnchor="middle" fontSize="3.5" fontWeight="600" fill="#92400e">EAST</text>
              <text x="48" y="42" textAnchor="middle" fontSize="3.5" fontWeight="600" fill="#b45309">CENTRAL</text>
              <text x="20" y="44" textAnchor="middle" fontSize="3.5" fontWeight="600" fill="#a16207">WEST</text>
            </g>
          </svg>
        </div>
      </div>

      {/* Side Panel */}
      {selectedArea && (
        <div className="w-96 bg-white rounded-lg border border-slate-200 p-6 animate-in slide-in-from-right">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3>{selectedArea.name}</h3>
              <p className="text-slate-600 text-sm mt-1">{selectedArea.region} Region</p>
            </div>
            <button
              onClick={() => setSelectedArea(null)}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-600" />
            </button>
          </div>

          {/* Risk Status */}
          <div className={`p-4 rounded-lg mb-6 ${
            selectedArea.riskLevel === 'high' ? 'bg-red-50 border border-red-200' :
            selectedArea.riskLevel === 'medium' ? 'bg-amber-50 border border-amber-200' :
            'bg-emerald-50 border border-emerald-200'
          }`}>
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className={`w-4 h-4 ${
                selectedArea.riskLevel === 'high' ? 'text-red-600' :
                selectedArea.riskLevel === 'medium' ? 'text-amber-600' :
                'text-emerald-600'
              }`} />
              <span className={`${
                selectedArea.riskLevel === 'high' ? 'text-red-900' :
                selectedArea.riskLevel === 'medium' ? 'text-amber-900' :
                'text-emerald-900'
              }`}>
                {selectedArea.riskLevel === 'high' ? 'High Risk Area' :
                 selectedArea.riskLevel === 'medium' ? 'Medium Risk Area' :
                 'Low Risk Area'}
              </span>
            </div>
            <p className={`text-sm ${
              selectedArea.riskLevel === 'high' ? 'text-red-700' :
              selectedArea.riskLevel === 'medium' ? 'text-amber-700' :
              'text-emerald-700'
            }`}>
              {selectedArea.flagged} senior{selectedArea.flagged !== 1 ? 's' : ''} flagged for follow-up
            </p>
          </div>

          {/* Stats */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-teal-600" />
                <span className="text-slate-600">Total Seniors</span>
              </div>
              <span className="text-slate-900">{selectedArea.seniors}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <span className="text-slate-600">Flagged for Follow-up</span>
              </div>
              <span className="text-slate-900">{selectedArea.flagged}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-teal-600 flex items-center justify-center text-white text-xs">
                  %
                </div>
                <span className="text-slate-600">At-Risk Rate</span>
              </div>
              <span className="text-slate-900">
                {((selectedArea.flagged / selectedArea.seniors) * 100).toFixed(1)}%
              </span>
            </div>
          </div>

          {/* Assigned Workers */}
          <div>
            <h4 className="mb-3 text-slate-900">Assigned Social Link Workers</h4>
            <div className="space-y-2">
              {selectedArea.workers.map((worker) => (
                <div key={worker} className="flex items-center gap-3 p-3 bg-teal-50 rounded-lg border border-teal-200">
                  <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-white text-sm">
                    {worker.split(' ').map(n => n[0]).join('')}
                  </div>
                  <span className="text-slate-900">{worker}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 mt-6">
            <button className="w-full px-4 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
              View Detailed Analytics
            </button>
            <button className="w-full px-4 py-3 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors">
              Schedule Visits
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
