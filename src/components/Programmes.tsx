import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { TrendingUp, Users, Star, Plus, X } from "lucide-react";

interface Programme {
  name: string;
  participants: number;
  satisfaction: number;
  enjoyment: number;
  willingness: number;
  description?: string;
  eligibility?: string;
  location?: string;
  category?: string;
  workers?: string[];
}

const initialProgrammesData: Programme[] = [
  {
    name: "Art Therapy",
    participants: 156,
    satisfaction: 8.7,
    enjoyment: 9.1,
    willingness: 92,
    description: "Creative art activities for seniors",
    eligibility: "All seniors",
    location: "Community Centre",
    category: "Arts & Crafts",
    workers: ["Sarah Tan"],
  },
  {
    name: "Gentle Exercise",
    participants: 234,
    satisfaction: 8.3,
    enjoyment: 8.5,
    willingness: 88,
    description: "Light physical activities",
    eligibility: "Mobile seniors",
    location: "Sports Hall",
    category: "Physical Activity",
    workers: ["Michael Lee"],
  },
  {
    name: "Gardening Club",
    participants: 98,
    satisfaction: 9.2,
    enjoyment: 9.4,
    willingness: 95,
    description: "Outdoor gardening activities",
    eligibility: "All seniors",
    location: "Community Garden",
    category: "Nature & Outdoors",
    workers: ["Emma Tan"],
  },
  {
    name: "Music Sessions",
    participants: 187,
    satisfaction: 8.9,
    enjoyment: 9.3,
    willingness: 91,
    description: "Music appreciation and singing",
    eligibility: "All seniors",
    location: "Activity Room",
    category: "Arts & Entertainment",
    workers: ["David Chen"],
  },
  {
    name: "Social Bingo",
    participants: 143,
    satisfaction: 7.8,
    enjoyment: 8.2,
    willingness: 82,
    description: "Interactive bingo games",
    eligibility: "All seniors",
    location: "Multi-purpose Hall",
    category: "Games & Social",
    workers: ["Rachel Ng"],
  },
  {
    name: "Cooking Class",
    participants: 76,
    satisfaction: 8.6,
    enjoyment: 8.9,
    willingness: 87,
    description: "Simple cooking and baking",
    eligibility: "Independent seniors",
    location: "Kitchen Facility",
    category: "Life Skills",
    workers: ["Lisa Wong"],
  },
];

const trendData = [
  { month: "Jan", satisfaction: 7.8 },
  { month: "Feb", satisfaction: 8.1 },
  { month: "Mar", satisfaction: 8.3 },
  { month: "Apr", satisfaction: 8.5 },
  { month: "May", satisfaction: 8.7 },
];

const regionData = [
  { name: "Bedok", value: 156 },
  { name: "Toa Payoh", value: 121 },
  { name: "Tampines", value: 142 },
  { name: "Jurong", value: 98 },
  { name: "Others", value: 234 },
];

const COLORS = ["#14b8a6", "#3b82f6", "#f59e0b", "#8b5cf6", "#64748b"];

const availableWorkers = [
  "Sarah Tan",
  "John Lim",
  "Michael Lee",
  "David Chen",
  "Rachel Ng",
  "Lisa Wong",
  "James Koh",
  "Emma Tan",
];

const programmeCategories = [
  "Arts & Crafts",
  "Physical Activity",
  "Nature & Outdoors",
  "Arts & Entertainment",
  "Games & Social",
  "Life Skills",
  "Health & Wellness",
  "Education & Learning",
];

export function Programmes() {
  const [selectedProgramme, setSelectedProgramme] = useState<string | null>(
    null
  );
  const [programmesData, setProgrammesData] = useState<Programme[]>(
    initialProgrammesData
  );
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProgramme, setNewProgramme] = useState<Partial<Programme>>({
    name: "",
    description: "",
    eligibility: "",
    location: "",
    category: "",
    workers: [],
    participants: 0,
    satisfaction: 0,
    enjoyment: 0,
    willingness: 0,
  });

  const handleCreateProgramme = () => {
    if (!newProgramme.name || !newProgramme.description) {
      alert("Please fill in at least the Programme Name and Description");
      return;
    }

    const programmeToAdd: Programme = {
      name: newProgramme.name,
      description: newProgramme.description || "",
      eligibility: newProgramme.eligibility || "All seniors",
      location: newProgramme.location || "TBD",
      category: newProgramme.category || "General",
      workers: newProgramme.workers || [],
      participants: 0,
      satisfaction: 0,
      enjoyment: 0,
      willingness: 0,
    };

    setProgrammesData([...programmesData, programmeToAdd]);
    setShowCreateModal(false);
    setNewProgramme({
      name: "",
      description: "",
      eligibility: "",
      location: "",
      category: "",
      workers: [],
      participants: 0,
      satisfaction: 0,
      enjoyment: 0,
      willingness: 0,
    });
  };

  const toggleWorker = (worker: string) => {
    const currentWorkers = newProgramme.workers || [];
    if (currentWorkers.includes(worker)) {
      setNewProgramme({
        ...newProgramme,
        workers: currentWorkers.filter((w) => w !== worker),
      });
    } else {
      setNewProgramme({
        ...newProgramme,
        workers: [...currentWorkers, worker],
      });
    }
  };

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2>Programmes Dashboard</h2>
          <p className="text-slate-600 mt-1">
            Monitor programme participation and feedback collected via TOTO
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Create New Programme
        </button>
      </div>

      {/* Create Programme Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800/60 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white">
              <h3>Create New Programme</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Programme Name */}
              <div>
                <label className="block text-sm text-slate-700 mb-2">
                  Programme Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newProgramme.name}
                  onChange={(e) =>
                    setNewProgramme({ ...newProgramme, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="e.g., Tai Chi for Seniors"
                />
              </div>

              {/* Programme Description */}
              <div>
                <label className="block text-sm text-slate-700 mb-2">
                  Programme Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={newProgramme.description}
                  onChange={(e) =>
                    setNewProgramme({
                      ...newProgramme,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 h-24"
                  placeholder="Brief description of the programme activities and goals"
                />
              </div>

              {/* Programme Category */}
              <div>
                <label className="block text-sm text-slate-700 mb-2">
                  Programme Category
                </label>
                <select
                  value={newProgramme.category}
                  onChange={(e) =>
                    setNewProgramme({
                      ...newProgramme,
                      category: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Select a category</option>
                  {programmeCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Eligibility */}
              <div>
                <label className="block text-sm text-slate-700 mb-2">
                  Who it is for (Eligibility)
                </label>
                <input
                  type="text"
                  value={newProgramme.eligibility}
                  onChange={(e) =>
                    setNewProgramme({
                      ...newProgramme,
                      eligibility: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="e.g., All seniors, Mobile seniors only, etc."
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm text-slate-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={newProgramme.location}
                  onChange={(e) =>
                    setNewProgramme({
                      ...newProgramme,
                      location: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="e.g., Community Centre, Activity Room 3"
                />
              </div>

              {/* Social Link Workers */}
              <div>
                <label className="block text-sm text-slate-700 mb-2">
                  Social Link Workers Involved
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {availableWorkers.map((worker) => (
                    <label
                      key={worker}
                      className="flex items-center gap-2 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={newProgramme.workers?.includes(worker)}
                        onChange={() => toggleWorker(worker)}
                        className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                      />
                      <span className="text-sm text-slate-700">{worker}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 flex gap-3 justify-end sticky bottom-0 bg-white">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateProgramme}
                className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
              >
                Create Programme
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Active Programmes</span>
            <TrendingUp className="w-5 h-5 text-teal-600" />
          </div>
          <div className="text-slate-900">{programmesData.length}</div>
          <p className="text-sm text-slate-500 mt-1">Running this month</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Total Participants</span>
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-slate-900">
            {programmesData.reduce((sum, p) => sum + p.participants, 0)}
          </div>
          <p className="text-sm text-emerald-600 mt-1">↑ 18% from last month</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Avg Satisfaction</span>
            <Star className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-slate-900">8.7/10</div>
          <p className="text-sm text-emerald-600 mt-1">↑ 0.4 this month</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Return Rate</span>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-slate-900">89%</div>
          <p className="text-sm text-slate-500 mt-1">Willing to attend again</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h3 className="mb-4">Programme Participation</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={programmesData.filter((p) => p.participants > 0)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="name"
                stroke="#64748b"
                angle={-45}
                textAnchor="end"
                height={80}
                fontSize={12}
              />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="participants" fill="#14b8a6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h3 className="mb-4">Satisfaction Trend Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis domain={[0, 10]} stroke="#64748b" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="satisfaction"
                stroke="#3b82f6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Regional Distribution */}
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h3 className="mb-4">Participation by Region</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={regionData}
                cx="50%"
                cy="45%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={70}
                fill="#8884d8"
                dataKey="value"
              >
                {regionData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Programmes by Satisfaction */}
        <div className="col-span-2 bg-white p-6 rounded-lg border border-slate-200">
          <h3 className="mb-4">Programme Details & Metrics</h3>
          <div className="space-y-3 max-h-[280px] overflow-y-auto">
            {programmesData.map((programme) => (
              <div
                key={programme.name}
                className="p-4 border border-slate-200 rounded-lg hover:border-teal-300 hover:bg-teal-50 transition-all cursor-pointer"
                onClick={() => setSelectedProgramme(programme.name)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <p className="text-slate-900">{programme.name}</p>
                      <span className="text-sm text-slate-500">
                        {programme.participants} participants
                      </span>
                    </div>
                    {programme.participants > 0 && (
                      <div className="flex gap-6 mt-2">
                        <div className="text-sm">
                          <span className="text-slate-600">Satisfaction: </span>
                          <span className="text-teal-600">
                            {programme.satisfaction}/10
                          </span>
                        </div>
                        <div className="text-sm">
                          <span className="text-slate-600">Enjoyment: </span>
                          <span className="text-blue-600">
                            {programme.enjoyment}/10
                          </span>
                        </div>
                        <div className="text-sm">
                          <span className="text-slate-600">Return Rate: </span>
                          <span className="text-emerald-600">
                            {programme.willingness}%
                          </span>
                        </div>
                      </div>
                    )}
                    {programme.participants === 0 && (
                      <p className="text-sm text-slate-500 mt-2">
                        New programme - No data yet
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TOTO Questions Section */}
      <div className="bg-white p-6 rounded-lg border border-slate-200">
        <h3 className="mb-4">Data Collected via TOTO Questions</h3>
        <p className="text-slate-600 mb-4">
          All programme metrics are gathered through TOTO's post-activity
          questions, including:
        </p>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-teal-50 rounded-lg border border-teal-200">
            <p className="text-sm text-teal-900">
              "How much did you enjoy today's activity?"
            </p>
            <p className="text-xs text-teal-700 mt-2">
              Asked immediately after programme
            </p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-900">
              "Would you like to join this activity again?"
            </p>
            <p className="text-xs text-blue-700 mt-2">
              Measures willingness to return
            </p>
          </div>
          <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
            <p className="text-sm text-amber-900">
              "How are you feeling overall today?"
            </p>
            <p className="text-xs text-amber-700 mt-2">
              Wellbeing indicator check
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
