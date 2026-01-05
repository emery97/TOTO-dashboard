import { useState } from 'react';
import { Overview } from './components/Overview';
import { SingaporeMap } from './components/SingaporeMap';
import { Programmes } from './components/Programmes';
import { TotoQuestions } from './components/TotoQuestions';
import { ImpactInsights } from './components/ImpactInsights';
import { SocialLinkWorkers } from './components/SocialLinkWorkers';
import { LayoutDashboard, Map, Calendar, MessageSquare, TrendingUp, Users } from 'lucide-react';

type TabType = 'overview' | 'map' | 'programmes' | 'questions' | 'insights' | 'workers';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const navItems = [
    { id: 'overview' as TabType, label: 'Overview', icon: LayoutDashboard },
    { id: 'map' as TabType, label: 'Singapore Map', icon: Map },
    { id: 'programmes' as TabType, label: 'Programmes', icon: Calendar },
    { id: 'questions' as TabType, label: 'TOTO Questions', icon: MessageSquare },
    { id: 'insights' as TabType, label: 'Impact & Insights', icon: TrendingUp },
    { id: 'workers' as TabType, label: 'Social Link Workers', icon: Users },
  ];

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-200">
          <h1 className="text-teal-600">My TOTO Admin</h1>
          <p className="text-slate-500 text-sm mt-1">Senior Wellbeing Dashboard</p>
        </div>
        
        <nav className="flex-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                  activeTab === item.id
                    ? 'bg-teal-50 text-teal-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <div className="text-sm text-slate-500">
            <p>NHG Healthcare</p>
            <p className="text-xs mt-1">Staff Portal v1.0</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {activeTab === 'overview' && <Overview />}
        {activeTab === 'map' && <SingaporeMap />}
        {activeTab === 'programmes' && <Programmes />}
        {activeTab === 'questions' && <TotoQuestions />}
        {activeTab === 'insights' && <ImpactInsights />}
        {activeTab === 'workers' && <SocialLinkWorkers />}
      </main>
    </div>
  );
}
