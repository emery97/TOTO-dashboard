import { useState } from 'react';
import { Users, AlertCircle, MapPin, TrendingUp, Phone, Mail, ChevronRight } from 'lucide-react';

interface Worker {
  id: string;
  name: string;
  region: string;
  seniorsSupported: number;
  flaggedSeniors: number;
  pendingFollowUps: number;
  completionRate: number;
  email: string;
  phone: string;
}

const workers: Worker[] = [
  {
    id: 'w1',
    name: 'Sarah Tan',
    region: 'Woodlands, Yishun',
    seniorsSupported: 87,
    flaggedSeniors: 5,
    pendingFollowUps: 2,
    completionRate: 96,
    email: 'sarah.tan@nhg.sg',
    phone: '+65 9123 4567',
  },
  {
    id: 'w2',
    name: 'Michael Lee',
    region: 'Ang Mo Kio, Bishan',
    seniorsSupported: 134,
    flaggedSeniors: 7,
    pendingFollowUps: 3,
    completionRate: 94,
    email: 'michael.lee@nhg.sg',
    phone: '+65 9234 5678',
  },
  {
    id: 'w3',
    name: 'David Chen',
    region: 'Toa Payoh, Serangoon',
    seniorsSupported: 121,
    flaggedSeniors: 4,
    pendingFollowUps: 1,
    completionRate: 98,
    email: 'david.chen@nhg.sg',
    phone: '+65 9345 6789',
  },
  {
    id: 'w4',
    name: 'Rachel Ng',
    region: 'Hougang, Bedok',
    seniorsSupported: 156,
    flaggedSeniors: 12,
    pendingFollowUps: 5,
    completionRate: 91,
    email: 'rachel.ng@nhg.sg',
    phone: '+65 9456 7890',
  },
  {
    id: 'w5',
    name: 'Lisa Wong',
    region: 'Tampines, Bedok',
    seniorsSupported: 142,
    flaggedSeniors: 8,
    pendingFollowUps: 4,
    completionRate: 93,
    email: 'lisa.wong@nhg.sg',
    phone: '+65 9567 8901',
  },
  {
    id: 'w6',
    name: 'James Koh',
    region: 'Jurong West, Jurong East',
    seniorsSupported: 98,
    flaggedSeniors: 4,
    pendingFollowUps: 2,
    completionRate: 95,
    email: 'james.koh@nhg.sg',
    phone: '+65 9678 9012',
  },
  {
    id: 'w7',
    name: 'Emma Tan',
    region: 'Clementi, Bukit Merah',
    seniorsSupported: 76,
    flaggedSeniors: 2,
    pendingFollowUps: 1,
    completionRate: 97,
    email: 'emma.tan@nhg.sg',
    phone: '+65 9789 0123',
  },
];

interface FlaggedSenior {
  name: string;
  age: number;
  lastInteraction: string;
  riskLevel: 'low' | 'medium' | 'high';
  reason: string;
  totoInsight: string;
}

const mockFlaggedSeniors: Record<string, FlaggedSenior[]> = {
  w4: [
    {
      name: 'Mrs. Lim Ah Moi',
      age: 78,
      lastInteraction: '2 hours ago',
      riskLevel: 'high',
      reason: 'Low mood score (2/10)',
      totoInsight: 'Reported feeling lonely for 3 consecutive days',
    },
    {
      name: 'Mr. Tan Wei Ming',
      age: 72,
      lastInteraction: '5 hours ago',
      riskLevel: 'medium',
      reason: 'Missed meals',
      totoInsight: 'Skipped breakfast and lunch today',
    },
  ],
};

export function SocialLinkWorkers() {
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);

  return (
    <div className="p-8">
      <div className="mb-6">
        <h2>Social Link Workers</h2>
        <p className="text-slate-600 mt-1">Monitor assigned workers and seniors requiring follow-up</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Total Workers</span>
            <Users className="w-5 h-5 text-teal-600" />
          </div>
          <div className="text-slate-900">{workers.length}</div>
          <p className="text-sm text-slate-500 mt-1">Active in the field</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Seniors Supported</span>
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-slate-900">
            {workers.reduce((sum, w) => sum + w.seniorsSupported, 0)}
          </div>
          <p className="text-sm text-slate-500 mt-1">Across all regions</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Pending Follow-ups</span>
            <AlertCircle className="w-5 h-5 text-amber-600" />
          </div>
          <div className="text-slate-900">
            {workers.reduce((sum, w) => sum + w.pendingFollowUps, 0)}
          </div>
          <p className="text-sm text-slate-500 mt-1">Requiring attention</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Avg Completion Rate</span>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-slate-900">
            {Math.round(workers.reduce((sum, w) => sum + w.completionRate, 0) / workers.length)}%
          </div>
          <p className="text-sm text-emerald-600 mt-1">Above target</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Workers List */}
        <div className="col-span-2 bg-white rounded-lg border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <h3>All Social Link Workers</h3>
            <p className="text-slate-600 text-sm mt-1">Click to view detailed profile and assigned seniors</p>
          </div>

          <div className="divide-y divide-slate-200">
            {workers.map((worker) => (
              <div
                key={worker.id}
                onClick={() => setSelectedWorker(worker)}
                className="p-6 hover:bg-slate-50 cursor-pointer transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full bg-teal-600 flex items-center justify-center text-white flex-shrink-0">
                      {worker.name.split(' ').map(n => n[0]).join('')}
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <p className="text-slate-900 mb-1">{worker.name}</p>
                      <div className="flex items-center gap-2 text-sm text-slate-600 mb-3">
                        <MapPin className="w-4 h-4" />
                        <span>{worker.region}</span>
                      </div>

                      {/* Stats Row */}
                      <div className="flex items-center gap-6 text-sm">
                        <div>
                          <span className="text-slate-600">Seniors: </span>
                          <span className="text-slate-900">{worker.seniorsSupported}</span>
                        </div>
                        <div>
                          <span className="text-slate-600">Flagged: </span>
                          <span className={worker.flaggedSeniors > 8 ? 'text-red-600' : 'text-amber-600'}>
                            {worker.flaggedSeniors}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-600">Pending: </span>
                          <span className="text-amber-600">{worker.pendingFollowUps}</span>
                        </div>
                        <div>
                          <span className="text-slate-600">Completion: </span>
                          <span className="text-emerald-600">{worker.completionRate}%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <ChevronRight className="w-5 h-5 text-slate-400 flex-shrink-0" />
                </div>

                {/* Alert if high workload */}
                {worker.flaggedSeniors > 8 && (
                  <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
                    <p className="text-sm text-red-700">High caseload - consider redistribution</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Worker Detail Panel */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          {selectedWorker ? (
            <div>
              <h3 className="mb-4">Worker Profile</h3>
              
              {/* Worker Details */}
              <div className="mb-6">
                <div className="w-16 h-16 rounded-full bg-teal-600 flex items-center justify-center text-white mb-4 mx-auto">
                  <span className="text-xl">
                    {selectedWorker.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <p className="text-center text-slate-900 mb-1">{selectedWorker.name}</p>
                <p className="text-center text-sm text-slate-600 mb-4">{selectedWorker.region}</p>

                {/* Contact Info */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Mail className="w-4 h-4" />
                    <span>{selectedWorker.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Phone className="w-4 h-4" />
                    <span>{selectedWorker.phone}</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-3 mb-6">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 mb-1">Seniors Supported</p>
                  <p className="text-slate-900">{selectedWorker.seniorsSupported}</p>
                </div>
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-sm text-amber-700 mb-1">Flagged via TOTO</p>
                  <p className="text-amber-900">{selectedWorker.flaggedSeniors} seniors</p>
                </div>
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm text-red-700 mb-1">Pending Follow-ups</p>
                  <p className="text-red-900">{selectedWorker.pendingFollowUps} cases</p>
                </div>
                <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                  <p className="text-sm text-emerald-700 mb-1">Completion Rate</p>
                  <p className="text-emerald-900">{selectedWorker.completionRate}%</p>
                </div>
              </div>

              {/* Flagged Seniors */}
              {mockFlaggedSeniors[selectedWorker.id] && (
                <div>
                  <h4 className="text-sm text-slate-900 mb-3">Flagged Seniors</h4>
                  <div className="space-y-3">
                    {mockFlaggedSeniors[selectedWorker.id].map((senior, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-lg border ${
                          senior.riskLevel === 'high'
                            ? 'bg-red-50 border-red-200'
                            : 'bg-amber-50 border-amber-200'
                        }`}
                      >
                        <p className="text-sm text-slate-900 mb-1">{senior.name}, {senior.age}</p>
                        <p className="text-xs text-slate-600 mb-2">{senior.lastInteraction}</p>
                        <p className="text-xs text-slate-700 mb-1">
                          <span className="font-medium">Reason:</span> {senior.reason}
                        </p>
                        <p className="text-xs text-slate-700">
                          <span className="font-medium">TOTO says:</span> {senior.totoInsight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <button className="w-full mt-6 px-4 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
                View Full Details
              </button>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Select a worker to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
