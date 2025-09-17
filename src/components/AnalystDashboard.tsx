import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, MessageSquare, MapPin, AlertTriangle, Clock, Filter, BarChart3, PieChart, Activity, Brain, Shield, Eye, LogOut, Zap } from 'lucide-react';
import { HazardReport } from '../types';
import VRSection from './VRSection';

// Utility function to format timestamps
const formatTimeAgo = (timestamp: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - timestamp.getTime()) / 1000);
  
  if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  return `${Math.floor(diffInSeconds / 86400)}d ago`;
};

interface AnalystDashboardProps {
  reports: HazardReport[];
  citizenReports: number;
  socialMediaData: number;
  onLogout: () => void;
}

const AnalystDashboard: React.FC<AnalystDashboardProps> = ({ reports, citizenReports, socialMediaData, onLogout }) => {
  const [timeFilter, setTimeFilter] = useState('24h');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'reports' | 'vr'>('dashboard');
  const [aiFilterEnabled, setAiFilterEnabled] = useState(true);

  // Enhanced reports with AI scoring
  const [enhancedReports, setEnhancedReports] = useState<HazardReport[]>([]);

  useEffect(() => {
    // Simulate AI/NLP analysis for reports
    const processedReports = reports.map(report => ({
      ...report,
      aiScore: Math.floor(Math.random() * 40) + 60, // Random score between 60-100
      nlpAnalysis: {
        sentiment: ['positive', 'neutral', 'negative'][Math.floor(Math.random() * 3)] as any,
        confidence: Math.floor(Math.random() * 30) + 70,
        keywords: ['ocean', 'hazard', 'safety', 'urgent'].slice(0, Math.floor(Math.random() * 3) + 1),
        isSpam: Math.random() < 0.15 // 15% chance of being flagged as spam
      }
    }));
    setEnhancedReports(processedReports);
  }, [reports]);

  const regions = [
    'Mumbai Coast', 'Chennai Marina', 'Goa Beaches', 'Kochi Harbor', 
    'Puducherry Coast', 'Visakhapatnam Port', 'Thiruvananthapuram'
  ];

  const getSourceIcon = (source: 'citizen' | 'social') => {
    return source === 'citizen' ? (
      <Users className="w-4 h-4 text-blue-400" />
    ) : (
      <MessageSquare className="w-4 h-4 text-green-400" />
    );
  };

  // Filter reports based on AI score
  const filteredReports = aiFilterEnabled 
    ? enhancedReports.filter(report => (report.aiScore || 0) >= 70)
    : enhancedReports;

  const suspiciousReports = enhancedReports.filter(report => (report.aiScore || 0) < 70);

  const mockValidatedReports = filteredReports.slice(0, 4).map((report, index) => ({
    id: report.id,
    source: index % 2 === 0 ? 'citizen' as const : 'social' as const,
    location: report.location.name,
    type: report.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
    severity: report.severity,
    timestamp: formatTimeAgo(report.timestamp),
    confidence: report.aiScore || 85,
    aiScore: report.aiScore
  }));

  const tabs = [
    {
      id: 'dashboard',
      name: 'Analytics Dashboard',
      icon: <BarChart3 className="w-5 h-5" />
    },
    {
      id: 'reports',
      name: 'AI Report Analysis',
      icon: <Brain className="w-5 h-5" />
    },
    {
      id: 'vr',
      name: 'Virtual Reality',
      icon: <Eye className="w-5 h-5" />
    }
  ];

  const mockTrendData = [
    { time: '00:00', citizen: 12, social: 28 },
    { time: '04:00', citizen: 8, social: 22 },
    { time: '08:00', citizen: 25, social: 45 },
    { time: '12:00', citizen: 32, social: 38 },
    { time: '16:00', citizen: 28, social: 52 },
    { time: '20:00', citizen: 18, social: 35 }
  ];

  return (
    <div className="min-h-screen bg-slate-900 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Analyst Portal</h1>
              <p className="text-slate-400">AI-powered ocean safety intelligence platform</p>
            </div>
            <div className="mt-4 sm:mt-0 flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-green-400">
                <Shield className="w-5 h-5" />
                <span className="text-sm">Authenticated</span>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-1 bg-slate-800/50 p-1 rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* VR Section */}
        {activeTab === 'vr' && <VRSection reports={enhancedReports} />}

        {/* AI Report Analysis Tab */}
        {activeTab === 'reports' && (
          <div className="space-y-6 sm:space-y-8">
            {/* AI Controls */}
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl p-4 sm:p-6 border border-slate-700/50">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-2 flex items-center">
                    <Brain className="w-6 h-6 mr-2" />
                    AI Report Analysis
                  </h2>
                  <p className="text-slate-400">Machine learning powered report validation and spam detection</p>
                </div>
                <div className="mt-4 sm:mt-0 flex items-center space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={aiFilterEnabled}
                      onChange={(e) => setAiFilterEnabled(e.target.checked)}
                      className="rounded bg-slate-700 border-slate-600 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-slate-300 text-sm">AI Filter (≥70% score)</span>
                  </label>
                </div>
              </div>

              {/* AI Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <div className="bg-slate-700/30 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400 text-sm">Valid Reports</span>
                    <Zap className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-green-400">{filteredReports.length}</div>
                  <div className="text-xs text-slate-500">AI Score ≥70%</div>
                </div>
                
                <div className="bg-slate-700/30 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400 text-sm">Suspicious</span>
                    <AlertTriangle className="w-5 h-5 text-orange-400" />
                  </div>
                  <div className="text-2xl font-bold text-orange-400">{suspiciousReports.length}</div>
                  <div className="text-xs text-slate-500">AI Score &lt;70%</div>
                </div>
                
                <div className="bg-slate-700/30 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400 text-sm">Avg AI Score</span>
                    <Brain className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-blue-400">
                    {Math.round(enhancedReports.reduce((acc, r) => acc + (r.aiScore || 0), 0) / enhancedReports.length)}%
                  </div>
                  <div className="text-xs text-slate-500">Confidence Level</div>
                </div>
                
                <div className="bg-slate-700/30 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400 text-sm">Spam Detected</span>
                    <Shield className="w-5 h-5 text-red-400" />
                  </div>
                  <div className="text-2xl font-bold text-red-400">
                    {enhancedReports.filter(r => r.nlpAnalysis?.isSpam).length}
                  </div>
                  <div className="text-xs text-slate-500">Auto-flagged</div>
                </div>
              </div>
            </div>

            {/* Reports Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {/* Valid Reports */}
              <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700/50">
                <div className="p-4 sm:p-6 border-b border-slate-700/50">
                  <h3 className="text-lg font-bold text-white flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-green-400" />
                    Validated Reports
                  </h3>
                  <p className="text-slate-400 text-sm mt-1">High confidence AI-verified reports</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {filteredReports.map((report) => (
                    <div key={report.id} className="p-4 border-b border-slate-700/50 last:border-b-0 hover:bg-slate-700/30 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-white font-medium">{report.location.name}</h4>
                          <p className="text-slate-400 text-sm">{report.type.replace('-', ' ')}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            (report.aiScore || 0) >= 90 ? 'bg-green-500/20 text-green-400' :
                            (report.aiScore || 0) >= 80 ? 'bg-blue-500/20 text-blue-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {report.aiScore}% AI
                          </span>
                        </div>
                      </div>
                      <p className="text-slate-300 text-sm mb-2">{report.description}</p>
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>{report.reporter}</span>
                        <span>{formatTimeAgo(report.timestamp)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suspicious Reports */}
              <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700/50">
                <div className="p-4 sm:p-6 border-b border-slate-700/50">
                  <h3 className="text-lg font-bold text-white flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-orange-400" />
                    Flagged for Review
                  </h3>
                  <p className="text-slate-400 text-sm mt-1">Low AI score or potential spam reports</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {suspiciousReports.map((report) => (
                    <div key={report.id} className="p-4 border-b border-slate-700/50 last:border-b-0 hover:bg-slate-700/30 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-white font-medium">{report.location.name}</h4>
                          <p className="text-slate-400 text-sm">{report.type.replace('-', ' ')}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            (report.aiScore || 0) < 50 ? 'bg-red-500/20 text-red-400' :
                            'bg-orange-500/20 text-orange-400'
                          }`}>
                            {report.aiScore}% AI
                          </span>
                          {report.nlpAnalysis?.isSpam && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-400">
                              SPAM
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-slate-300 text-sm mb-2">{report.description}</p>
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>{report.reporter}</span>
                        <div className="flex space-x-2">
                          <button className="text-green-400 hover:text-green-300">Approve</button>
                          <button className="text-red-400 hover:text-red-300">Reject</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <>
        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">Citizen Reports</p>
                  <p className="text-3xl font-bold text-blue-400">{citizenReports}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-green-400 text-sm font-medium">+12%</div>
                <div className="text-slate-500 text-xs">vs last week</div>
              </div>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '68%' }}></div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-green-600 p-2 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">Social Media Data</p>
                  <p className="text-3xl font-bold text-green-400">{socialMediaData}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-green-400 text-sm font-medium">+8%</div>
                <div className="text-slate-500 text-xs">vs last week</div>
              </div>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '82%' }}></div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-600 p-2 rounded-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">Active Alerts</p>
                  <p className="text-3xl font-bold text-orange-400">
                    {reports.filter(r => r.status === 'active').length}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-red-400 text-sm font-medium">+3</div>
                <div className="text-slate-500 text-xs">last 24h</div>
              </div>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-orange-600 h-2 rounded-full" style={{ width: '45%' }}></div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-purple-600 p-2 rounded-lg">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">Response Rate</p>
                  <p className="text-3xl font-bold text-purple-400">94%</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-green-400 text-sm font-medium">+2%</div>
                <div className="text-slate-500 text-xs">vs last week</div>
              </div>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-purple-600 h-2 rounded-full" style={{ width: '94%' }}></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Interactive Map with Hotspots */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-white mb-2">Unified Threat Map</h2>
                    <p className="text-slate-400">Combined citizen reports and social media intelligence</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <select
                      value={timeFilter}
                      onChange={(e) => setTimeFilter(e.target.value)}
                      className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                    >
                      <option value="1h">Last Hour</option>
                      <option value="24h">Last 24 Hours</option>
                      <option value="7d">Last 7 Days</option>
                      <option value="30d">Last 30 Days</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {/* Mock Map Interface */}
              <div className="relative h-64 sm:h-96 bg-gradient-to-br from-blue-900 via-slate-800 to-blue-900 p-4 sm:p-6">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDU5LCA3MywgOTUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
                
                {/* Hotspot Markers */}
                <div className="absolute top-16 left-20 cursor-pointer group">
                  <div className="relative">
                    <div className="w-6 h-6 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                    <div className="absolute -top-2 -left-2 w-10 h-10 bg-red-500/20 rounded-full animate-ping"></div>
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Mumbai: 23 reports
                    </div>
                  </div>
                </div>

                <div className="absolute top-32 right-24 cursor-pointer group">
                  <div className="relative">
                    <div className="w-5 h-5 bg-yellow-500 rounded-full animate-pulse shadow-lg shadow-yellow-500/50"></div>
                    <div className="absolute -top-1 -left-1 w-7 h-7 bg-yellow-500/20 rounded-full animate-ping"></div>
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Goa: 12 reports
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-20 left-1/3 cursor-pointer group">
                  <div className="relative">
                    <div className="w-4 h-4 bg-orange-500 rounded-full animate-pulse shadow-lg shadow-orange-500/50"></div>
                    <div className="absolute -top-1 -left-1 w-6 h-6 bg-orange-500/20 rounded-full animate-ping"></div>
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Chennai: 8 reports
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-slate-900/90 rounded-lg p-3">
                  <div className="text-white text-sm font-medium mb-2">Data Sources</div>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center space-x-2">
                      <Users className="w-3 h-3 text-blue-400" />
                      <span className="text-slate-300">Citizen Reports</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="w-3 h-3 text-green-400" />
                      <span className="text-slate-300">Social Media</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-slate-300">High Activity</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Visualization */}
              <div className="p-4 sm:p-6 border-t border-slate-700">
                <h3 className="text-lg font-semibold text-white mb-4">Report Trends (24h)</h3>
                <div className="h-32 flex items-end justify-between space-x-2">
                  {mockTrendData.map((data, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center space-y-1">
                      <div className="w-full flex flex-col space-y-1">
                        <div 
                          className="bg-blue-500 rounded-t"
                          style={{ height: `${(data.citizen / 40) * 80}px` }}
                        ></div>
                        <div 
                          className="bg-green-500 rounded-b"
                          style={{ height: `${(data.social / 60) * 80}px` }}
                        ></div>
                      </div>
                      <span className="text-xs text-slate-400">{data.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Live Report Feed */}
          <div className="bg-slate-800 rounded-xl border border-slate-700">
            <div className="p-4 sm:p-6 border-b border-slate-700">
              <h2 className="text-xl font-bold text-white mb-2">Live Validated Reports</h2>
              <p className="text-slate-400">Real-time verified incidents</p>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {mockValidatedReports.map((report) => (
                <div key={report.id} className="p-4 border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {getSourceIcon(report.source)}
                      <span className="text-white font-medium text-sm">{report.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        report.severity === 'critical' ? 'text-red-400 bg-red-500/20' :
                        report.severity === 'high' ? 'text-orange-400 bg-orange-500/20' :
                        'text-yellow-400 bg-yellow-500/20'
                      }`}>
                        {report.severity}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm mb-2">{report.type}</p>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{report.timestamp}</span>
                    <div className="flex items-center space-x-1">
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        report.confidence > 90 ? 'bg-green-500' :
                        report.confidence > 75 ? 'bg-yellow-500' :
                        'bg-orange-500'
                      }`}></div>
                      <span>{report.confidence}% confidence</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mt-6 sm:mt-8">
          {/* Sentiment Analysis */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <BarChart3 className="w-6 h-6 mr-2" />
              Sentiment Analysis
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Positive</span>
                  <span className="text-green-400">32%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '32%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Neutral</span>
                  <span className="text-blue-400">45%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Negative</span>
                  <span className="text-red-400">23%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: '23%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Data Filtering */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Filter className="w-6 h-6 mr-2" />
              Advanced Filters
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">Filter by Region</label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Regions</option>
                  {regions.map((region) => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">Data Sources</label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded bg-slate-700 border-slate-600 text-blue-600 focus:ring-blue-500" defaultChecked />
                    <span className="ml-2 text-slate-300 text-sm">Citizen Reports</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded bg-slate-700 border-slate-600 text-green-600 focus:ring-green-500" defaultChecked />
                    <span className="ml-2 text-slate-300 text-sm">Social Media</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded bg-slate-700 border-slate-600 text-purple-600 focus:ring-purple-500" />
                    <span className="ml-2 text-slate-300 text-sm">Weather Stations</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AnalystDashboard;