import { Users, AlertCircle, CheckCircle, Activity } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const weeklyData = [
  { day: 'Mon', interactions: 145 },
  { day: 'Tue', interactions: 162 },
  { day: 'Wed', interactions: 138 },
  { day: 'Thu', interactions: 171 },
  { day: 'Fri', interactions: 156 },
  { day: 'Sat', interactions: 98 },
  { day: 'Sun', interactions: 87 },
];

const wellbeingTrend = [
  { week: 'Week 1', score: 6.2 },
  { week: 'Week 2', score: 6.5 },
  { week: 'Week 3', score: 6.8 },
  { week: 'Week 4', score: 7.1 },
];

export function Overview() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h2>Dashboard Overview</h2>
        <p className="text-slate-600 mt-1">Monitor senior wellbeing and TOTO engagement across Singapore</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Total Seniors</span>
            <Users className="w-5 h-5 text-teal-600" />
          </div>
          <div className="text-slate-900">1,247</div>
          <p className="text-sm text-slate-500 mt-1">Active this month</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">TOTO Interactions</span>
            <Activity className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-slate-900">957</div>
          <p className="text-sm text-emerald-600 mt-1">↑ 12% from last week</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Require Follow-up</span>
            <AlertCircle className="w-5 h-5 text-amber-600" />
          </div>
          <div className="text-slate-900">23</div>
          <p className="text-sm text-slate-500 mt-1">Pending review</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Avg Wellbeing Score</span>
            <CheckCircle className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-slate-900">7.1/10</div>
          <p className="text-sm text-emerald-600 mt-1">↑ 0.9 this month</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h3 className="mb-4">Weekly TOTO Interactions</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="interactions" fill="#14b8a6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h3 className="mb-4">Wellbeing Score Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={wellbeingTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="week" stroke="#64748b" />
              <YAxis domain={[0, 10]} stroke="#64748b" />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 mt-6">
        <h3 className="mb-4">Recent Alerts & Follow-ups</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-slate-900">Senior in Bedok reported low mood (2/10)</p>
              <p className="text-sm text-slate-600 mt-1">Assigned to Sarah Tan • 2 hours ago</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg border border-amber-200">
            <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-slate-900">Senior in Toa Payoh missed 3 consecutive TOTO check-ins</p>
              <p className="text-sm text-slate-600 mt-1">Assigned to Michael Lee • 5 hours ago</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
            <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-slate-900">Follow-up completed for senior in Jurong</p>
              <p className="text-sm text-slate-600 mt-1">Resolved by Lisa Wong • 1 day ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
