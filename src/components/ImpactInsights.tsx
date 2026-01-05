import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Activity, Heart, Calendar, Filter } from 'lucide-react';

const wellbeingOverTime = [
  { week: 'Week 1', wellbeing: 6.2, engagement: 45 },
  { week: 'Week 2', wellbeing: 6.5, engagement: 58 },
  { week: 'Week 3', wellbeing: 6.8, engagement: 67 },
  { week: 'Week 4', wellbeing: 7.1, engagement: 73 },
  { week: 'Week 5', wellbeing: 7.3, engagement: 76 },
  { week: 'Week 6', wellbeing: 7.5, engagement: 81 },
];

const programmeImpact = [
  { programme: 'Art Therapy', beforeScore: 6.1, afterScore: 8.2, improvement: 34 },
  { programme: 'Music Sessions', beforeScore: 6.5, afterScore: 8.7, improvement: 34 },
  { programme: 'Gardening', beforeScore: 5.8, afterScore: 8.1, improvement: 40 },
  { programme: 'Exercise', beforeScore: 6.3, afterScore: 7.8, improvement: 24 },
  { programme: 'Social Bingo', beforeScore: 6.7, afterScore: 7.9, improvement: 18 },
];

const followUpTrend = [
  { month: 'Jan', flagged: 45, resolved: 38 },
  { month: 'Feb', flagged: 41, resolved: 37 },
  { month: 'Mar', flagged: 38, resolved: 35 },
  { month: 'Apr', flagged: 32, resolved: 30 },
  { month: 'May', flagged: 28, resolved: 26 },
];

const interactionFrequency = [
  { day: 'Mon', interactions: 145 },
  { day: 'Tue', interactions: 162 },
  { day: 'Wed', interactions: 138 },
  { day: 'Thu', interactions: 171 },
  { day: 'Fri', interactions: 156 },
  { day: 'Sat', interactions: 98 },
  { day: 'Sun', interactions: 87 },
];

export function ImpactInsights() {
  const [timePeriod, setTimePeriod] = useState('6weeks');
  const [selectedRegion, setSelectedRegion] = useState('all');

  return (
    <div className="p-8">
      <div className="mb-6">
        <h2>Impact & Insights</h2>
        <p className="text-slate-600 mt-1">Measure TOTO's effectiveness and real-world impact on senior wellbeing</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-600" />
          <span className="text-slate-600 text-sm">Filters:</span>
        </div>
        
        <select
          value={timePeriod}
          onChange={(e) => setTimePeriod(e.target.value)}
          className="px-4 py-2 border border-slate-200 rounded-lg text-slate-900 bg-white"
        >
          <option value="1week">Last Week</option>
          <option value="1month">Last Month</option>
          <option value="6weeks">Last 6 Weeks</option>
          <option value="3months">Last 3 Months</option>
        </select>

        <select
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
          className="px-4 py-2 border border-slate-200 rounded-lg text-slate-900 bg-white"
        >
          <option value="all">All Regions</option>
          <option value="bedok">Bedok</option>
          <option value="toapayoh">Toa Payoh</option>
          <option value="tampines">Tampines</option>
          <option value="jurong">Jurong</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Avg Wellbeing Score</span>
            <Heart className="w-5 h-5 text-rose-600" />
          </div>
          <div className="text-slate-900">7.5/10</div>
          <div className="flex items-center gap-1 mt-1 text-sm text-emerald-600">
            <TrendingUp className="w-4 h-4" />
            <span>+21% improvement</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">TOTO Engagement Rate</span>
            <Activity className="w-5 h-5 text-teal-600" />
          </div>
          <div className="text-slate-900">81%</div>
          <div className="flex items-center gap-1 mt-1 text-sm text-emerald-600">
            <TrendingUp className="w-4 h-4" />
            <span>+36% since start</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Follow-up Resolution</span>
            <TrendingDown className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-slate-900">93%</div>
          <div className="flex items-center gap-1 mt-1 text-sm text-emerald-600">
            <TrendingDown className="w-4 h-4" />
            <span>-38% cases flagged</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Avg Response Time</span>
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-slate-900">2.3 hrs</div>
          <p className="text-sm text-slate-500 mt-1">To flagged cases</p>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h3 className="mb-4">Wellbeing Score & Engagement Trend</h3>
          <p className="text-sm text-slate-600 mb-4">
            Relationship between TOTO interactions and wellbeing improvements
          </p>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={wellbeingOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="week" stroke="#64748b" />
              <YAxis yAxisId="left" stroke="#64748b" />
              <YAxis yAxisId="right" orientation="right" stroke="#64748b" />
              <Tooltip />
              <Legend />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="wellbeing"
                name="Wellbeing Score"
                stroke="#f43f5e"
                fill="#fda4af"
                fillOpacity={0.6}
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="engagement"
                name="Engagement %"
                stroke="#14b8a6"
                fill="#5eead4"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h3 className="mb-4">Programme Impact on Wellbeing</h3>
          <p className="text-sm text-slate-600 mb-4">
            Before vs. after wellbeing scores for programme participants
          </p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={programmeImpact}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="programme" stroke="#64748b" angle={-15} textAnchor="end" height={80} fontSize={12} />
              <YAxis domain={[0, 10]} stroke="#64748b" />
              <Tooltip />
              <Legend />
              <Bar dataKey="beforeScore" name="Before Programme" fill="#94a3b8" />
              <Bar dataKey="afterScore" name="After Programme" fill="#14b8a6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h3 className="mb-4">Follow-up Cases Trend</h3>
          <p className="text-sm text-slate-600 mb-4">
            Reduction in follow-up cases after consistent TOTO engagement
          </p>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={followUpTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="flagged" name="Flagged Cases" stroke="#f59e0b" strokeWidth={2} />
              <Line type="monotone" dataKey="resolved" name="Resolved Cases" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h3 className="mb-4">TOTO Interaction Frequency</h3>
          <p className="text-sm text-slate-600 mb-4">
            Daily interaction patterns throughout the week
          </p>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={interactionFrequency}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="interactions" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-white p-6 rounded-lg border border-slate-200">
        <h3 className="mb-4">Key Insights</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-5 bg-emerald-50 rounded-lg border border-emerald-200">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-6 h-6 text-emerald-600 mt-1" />
              <div>
                <p className="text-emerald-900 mb-2">Strong Positive Correlation</p>
                <p className="text-sm text-emerald-700">
                  Seniors with consistent TOTO interactions (5+ per week) show 34% higher wellbeing scores 
                  compared to those with sporadic engagement.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start gap-3">
              <Activity className="w-6 h-6 text-blue-600 mt-1" />
              <div>
                <p className="text-blue-900 mb-2">Programme Participation Boost</p>
                <p className="text-sm text-blue-700">
                  Seniors actively engaged with TOTO are 2.3x more likely to attend and enjoy NHG programmes, 
                  with return rates increasing from 61% to 89%.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 bg-amber-50 rounded-lg border border-amber-200">
            <div className="flex items-start gap-3">
              <TrendingDown className="w-6 h-6 text-amber-600 mt-1" />
              <div>
                <p className="text-amber-900 mb-2">Reduced Intervention Needs</p>
                <p className="text-sm text-amber-700">
                  Regions with high TOTO adoption have seen a 38% decrease in urgent follow-up cases, 
                  indicating earlier detection and proactive wellbeing support.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 bg-teal-50 rounded-lg border border-teal-200">
            <div className="flex items-start gap-3">
              <Heart className="w-6 h-6 text-teal-600 mt-1" />
              <div>
                <p className="text-teal-900 mb-2">Sustained Wellbeing Improvement</p>
                <p className="text-sm text-teal-700">
                  Seniors using TOTO for 6+ weeks maintain wellbeing improvements even between programme 
                  activities, suggesting lasting positive impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
