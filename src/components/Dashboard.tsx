import React, { useState, useEffect } from 'react';
import { 
  MapPin, AlertTriangle, Clock, TrendingUp, Users, Thermometer, Wind, Eye, 
  Activity, Zap, Filter, Search, Calendar, BarChart3, PieChart, Globe,
  Waves, Navigation, Shield, Target, Layers, RefreshCw, Download, Share2,
  ChevronDown, ChevronUp, Play, Pause, Volume2, VolumeX, Settings,
  Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut
} from 'lucide-react';
import { HazardReport } from '../types';

interface DashboardProps {
  reports: HazardReport[];
}

const Dashboard: React.FC<DashboardProps> = ({ reports }) => {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [timeFilter, setTimeFilter] = useState('24h');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMapFullscreen, setIsMapFullscreen] = useState(false);
  const [mapZoom, setMapZoom] = useState(1);
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState('reports');
  const [animatedStats, setAnimatedStats] = useState(false);
  const [hoveredReport, setHoveredReport] = useState<string | null>(null);
  const [mapMode, setMapMode] = useState<'satellite' | 'terrain' | 'hybrid'>('satellite');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'high': return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'low': return 'text-green-400 bg-green-500/20 border-green-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-500 animate-pulse';
      case 'verified': return 'bg-orange-500 animate-pulse';
      case 'investigating': return 'bg-yellow-500 animate-pulse';
      case 'resolved': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (diffHours > 0) {
      return `${diffHours}h ago`;
    } else {
      return `${diffMinutes}m ago`;
    }
  };

  // Enhanced ocean conditions with real-time updates
  const [oceanConditions, setOceanConditions] = useState({
    temperature: 28,
    waveHeight: 1.5,
    windSpeed: 15,
    visibility: 8,
    currentSpeed: 0.8,
    pressure: 1013,
    humidity: 72,
    uvIndex: 6
  });

  // Simulate real-time data updates
  useEffect(() => {
    if (isAutoRefresh) {
      const interval = setInterval(() => {
        setOceanConditions(prev => ({
          ...prev,
          temperature: prev.temperature + (Math.random() - 0.5) * 0.5,
          waveHeight: Math.max(0.5, prev.waveHeight + (Math.random() - 0.5) * 0.3),
          windSpeed: Math.max(0, prev.windSpeed + (Math.random() - 0.5) * 2),
          visibility: Math.max(1, Math.min(15, prev.visibility + (Math.random() - 0.5) * 0.5))
        }));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoRefresh]);

  // Animate stats on mount
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedStats(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || report.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  const recentReports = filteredReports.slice(0, 8);
  const activeAlerts = reports.filter(r => r.status === 'active' || r.status === 'verified').length;
  const investigatingReports = reports.filter(r => r.status === 'investigating').length;

  // Enhanced metrics with trends
  const metrics = [
    {
      id: 'alerts',
      title: 'Active Alerts',
      value: activeAlerts,
      change: '+12%',
      trend: 'up',
      icon: <AlertTriangle className="w-8 h-8 text-red-400" />,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-500/20',
      description: 'Critical incidents requiring immediate attention'
    },
    {
      id: 'reports',
      title: 'Total Reports',
      value: reports.length,
      change: '+8%',
      trend: 'up',
      icon: <Users className="w-8 h-8 text-blue-400" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/20',
      description: 'Community-submitted safety reports'
    },
    {
      id: 'investigating',
      title: 'Under Review',
      value: investigatingReports,
      change: '-5%',
      trend: 'down',
      icon: <Clock className="w-8 h-8 text-yellow-400" />,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-500/20',
      description: 'Reports currently being investigated'
    },
    {
      id: 'response',
      title: 'Response Rate',
      value: '94%',
      change: '+2%',
      trend: 'up',
      icon: <TrendingUp className="w-8 h-8 text-green-400" />,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/20',
      description: 'Average response time to critical alerts'
    }
  ];

  // Mock real-time activity feed
  const [activityFeed, setActivityFeed] = useState([
    { id: 1, type: 'alert', message: 'High wave alert issued for Mumbai Coast', time: '2 min ago', severity: 'high' },
    { id: 2, type: 'report', message: 'New citizen report from Goa Beach', time: '5 min ago', severity: 'medium' },
    { id: 3, type: 'resolved', message: 'Marine life warning resolved in Chennai', time: '12 min ago', severity: 'low' },
    { id: 4, type: 'system', message: 'Weather data updated for all regions', time: '18 min ago', severity: 'info' }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Enhanced Header with Controls */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                Ocean Safety Dashboard
              </h1>
              <p className="text-slate-400 text-lg">Real-time monitoring and threat analysis</p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <div className="flex items-center space-x-2 bg-slate-800/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-slate-700/50">
                <div className={`w-3 h-3 rounded-full ${isAutoRefresh ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
                <span className="text-slate-300 text-sm">
                  {isAutoRefresh ? 'Live' : 'Paused'}
                </span>
                <button
                  onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {isAutoRefresh ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
              </div>
              
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all transform hover:scale-105">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>

          {/* Advanced Search and Filters */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search reports, locations, or descriptions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
            
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
            >
              <option value="1h">Last Hour</option>
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
            
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Enhanced Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <div
              key={metric.id}
              className={`group relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 hover:bg-slate-800/70 transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer ${
                selectedMetric === metric.id ? 'ring-2 ring-blue-500/50' : ''
              } ${animatedStats ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedMetric(metric.id)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-teal-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${metric.color} shadow-lg`}>
                    {metric.icon}
                  </div>
                  <div className={`flex items-center space-x-1 text-sm font-medium ${
                    metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {metric.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingUp className="w-4 h-4 rotate-180" />}
                    <span>{metric.change}</span>
                  </div>
                </div>
                
                <div className="mb-2">
                  <p className="text-slate-400 text-sm font-medium">{metric.title}</p>
                  <p className="text-3xl font-bold text-white">{metric.value}</p>
                </div>
                
                <p className="text-slate-500 text-xs">{metric.description}</p>
                
                <div className="mt-4 w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div 
                    className={`bg-gradient-to-r ${metric.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: animatedStats ? '75%' : '0%' }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Enhanced Interactive Map */}
          <div className={`xl:col-span-2 ${isMapFullscreen ? 'fixed inset-4 z-50' : ''}`}>
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-700/50">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2 flex items-center">
                      <Globe className="w-6 h-6 mr-2" />
                      Live Threat Intelligence
                    </h2>
                    <p className="text-slate-400">Interactive hazard mapping with real-time updates</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <select
                      value={mapMode}
                      onChange={(e) => setMapMode(e.target.value as any)}
                      className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                    >
                      <option value="satellite">Satellite</option>
                      <option value="terrain">Terrain</option>
                      <option value="hybrid">Hybrid</option>
                    </select>
                    
                    <div className="flex items-center space-x-1 bg-slate-700 rounded-lg p-1">
                      <button
                        onClick={() => setMapZoom(Math.max(0.5, mapZoom - 0.1))}
                        className="p-1 text-slate-400 hover:text-white transition-colors"
                      >
                        <ZoomOut className="w-4 h-4" />
                      </button>
                      <span className="text-slate-300 text-sm px-2">{Math.round(mapZoom * 100)}%</span>
                      <button
                        onClick={() => setMapZoom(Math.min(2, mapZoom + 0.1))}
                        className="p-1 text-slate-400 hover:text-white transition-colors"
                      >
                        <ZoomIn className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => setIsMapFullscreen(!isMapFullscreen)}
                      className="p-2 text-slate-400 hover:text-white transition-colors"
                    >
                      {isMapFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Enhanced Map Interface */}
              <div className={`relative ${isMapFullscreen ? 'h-[calc(100vh-200px)]' : 'h-96'} bg-gradient-to-br from-blue-900 via-slate-800 to-blue-900 p-6 overflow-hidden`}>
                <div 
                  className="absolute inset-0 transition-transform duration-300"
                  style={{ transform: `scale(${mapZoom})` }}
                >
                  {/* Enhanced Grid Pattern */}
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDU5LCA3MywgOTUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
                  
                  {/* Animated Hazard Markers */}
                  {recentReports.map((report, index) => {
                    const positions = [
                      { top: '20%', left: '15%' },
                      { top: '35%', right: '20%' },
                      { bottom: '30%', left: '25%' },
                      { top: '50%', right: '35%' },
                      { bottom: '20%', right: '15%' },
                      { top: '25%', left: '45%' },
                      { bottom: '40%', left: '55%' },
                      { top: '60%', right: '25%' }
                    ];
                    
                    const position = positions[index] || positions[0];
                    
                    return (
                      <div
                        key={report.id}
                        className={`absolute cursor-pointer transform transition-all duration-300 hover:scale-125 hover:z-20 ${
                          hoveredReport === report.id ? 'scale-125 z-20' : ''
                        }`}
                        style={position}
                        onMouseEnter={() => setHoveredReport(report.id)}
                        onMouseLeave={() => setHoveredReport(null)}
                        onClick={() => setSelectedLocation(report.id)}
                      >
                        {/* Pulsing Ring */}
                        <div className={`absolute -inset-4 rounded-full animate-ping ${
                          report.severity === 'critical' ? 'bg-red-500/30' :
                          report.severity === 'high' ? 'bg-orange-500/30' :
                          report.severity === 'medium' ? 'bg-yellow-500/30' :
                          'bg-green-500/30'
                        }`}></div>
                        
                        {/* Main Marker */}
                        <div className={`relative w-6 h-6 rounded-full shadow-2xl ${
                          report.severity === 'critical' ? 'bg-red-500 shadow-red-500/50 animate-pulse' :
                          report.severity === 'high' ? 'bg-orange-500 shadow-orange-500/50 animate-pulse' :
                          report.severity === 'medium' ? 'bg-yellow-500 shadow-yellow-500/50 animate-pulse' :
                          'bg-green-500 shadow-green-500/50'
                        }`}>
                          <div className="absolute inset-0 rounded-full bg-white/20"></div>
                        </div>
                        
                        {/* Enhanced Tooltip */}
                        <div className={`absolute -top-20 left-1/2 transform -translate-x-1/2 bg-slate-900/95 backdrop-blur-sm text-white px-4 py-3 rounded-xl whitespace-nowrap border border-slate-700/50 shadow-2xl transition-all duration-300 ${
                          hoveredReport === report.id ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
                        }`}>
                          <div className="font-bold text-sm">{report.location.name}</div>
                          <div className="text-xs opacity-75 mt-1">{report.type.replace('-', ' ')}</div>
                          <div className={`text-xs mt-1 font-medium ${
                            report.severity === 'critical' ? 'text-red-400' :
                            report.severity === 'high' ? 'text-orange-400' :
                            report.severity === 'medium' ? 'text-yellow-400' :
                            'text-green-400'
                          }`}>
                            {report.severity.toUpperCase()} RISK
                          </div>
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900/95"></div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Weather Overlay */}
                  <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                    <h4 className="text-white font-bold mb-3 flex items-center">
                      <Activity className="w-4 h-4 mr-2" />
                      Weather Layer
                    </h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                        <span className="text-blue-300">Storm Systems</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                        <span className="text-yellow-300">High Winds</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-red-300">Severe Weather</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map Controls */}
                <div className="absolute bottom-4 left-4 flex flex-col space-y-2">
                  <button className="bg-slate-900/80 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-slate-800 transition-colors">
                    <Navigation className="w-4 h-4" />
                  </button>
                  <button className="bg-slate-900/80 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-slate-800 transition-colors">
                    <Target className="w-4 h-4" />
                  </button>
                  <button className="bg-slate-900/80 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-slate-800 transition-colors">
                    <Layers className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Enhanced Ocean Conditions */}
              <div className="p-6 border-t border-slate-700/50 bg-gradient-to-r from-slate-800/30 to-slate-700/30">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Waves className="w-5 h-5 mr-2" />
                  Live Ocean Conditions
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                  {[
                    { icon: <Thermometer className="w-5 h-5 text-blue-400" />, label: 'Temperature', value: `${oceanConditions.temperature.toFixed(1)}°C`, trend: '+0.2°' },
                    { icon: <Waves className="w-5 h-5 text-teal-400" />, label: 'Wave Height', value: `${oceanConditions.waveHeight.toFixed(1)}m`, trend: '+0.1m' },
                    { icon: <Wind className="w-5 h-5 text-green-400" />, label: 'Wind Speed', value: `${oceanConditions.windSpeed.toFixed(0)} km/h`, trend: '-2 km/h' },
                    { icon: <Eye className="w-5 h-5 text-purple-400" />, label: 'Visibility', value: `${oceanConditions.visibility.toFixed(1)} km`, trend: '+0.5km' },
                    { icon: <Activity className="w-5 h-5 text-orange-400" />, label: 'Current', value: `${oceanConditions.currentSpeed.toFixed(1)} m/s`, trend: 'stable' },
                    { icon: <BarChart3 className="w-5 h-5 text-indigo-400" />, label: 'Pressure', value: `${oceanConditions.pressure} hPa`, trend: '+2 hPa' },
                    { icon: <Zap className="w-5 h-5 text-cyan-400" />, label: 'Humidity', value: `${oceanConditions.humidity}%`, trend: '-3%' },
                    { icon: <Shield className="w-5 h-5 text-yellow-400" />, label: 'UV Index', value: `${oceanConditions.uvIndex}`, trend: 'high' }
                  ].map((condition, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-all duration-300 group cursor-pointer">
                      <div className="group-hover:scale-110 transition-transform duration-300">
                        {condition.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-slate-400 text-xs truncate">{condition.label}</p>
                        <p className="text-white font-medium text-sm">{condition.value}</p>
                        <p className="text-slate-500 text-xs">{condition.trend}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Activity Panel */}
          <div className="space-y-6">
            {/* Recent Reports */}
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl">
              <div className="p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-700/50">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Recent Reports
                  </h2>
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-400 text-sm">{filteredReports.length} total</span>
                    <RefreshCw className="w-4 h-4 text-slate-400 animate-spin" />
                  </div>
                </div>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {recentReports.map((report, index) => (
                  <div 
                    key={report.id} 
                    className="p-4 border-b border-slate-700/50 last:border-b-0 hover:bg-slate-700/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg cursor-pointer group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(report.status)}`}></div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" />
                            <span className="text-white font-medium text-sm group-hover:text-blue-300 transition-colors">
                              {report.location.name}
                            </span>
                          </div>
                          <p className="text-slate-400 text-xs mt-1">{report.type.replace('-', ' ')}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(report.severity)}`}>
                          {report.severity}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm mb-3 line-clamp-2">{report.description}</p>
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="flex items-center space-x-1">
                        <Users className="w-3 h-3" />
                        <span>{report.reporter}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{formatTimeAgo(report.timestamp)}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Activity Feed */}
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl">
              <div className="p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-700/50">
                <h2 className="text-xl font-bold text-white flex items-center">
                  <Activity className="w-5 h-5 mr-2" />
                  Live Activity
                </h2>
              </div>
              <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
                {activityFeed.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 bg-slate-700/20 rounded-lg hover:bg-slate-700/40 transition-colors">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      activity.severity === 'high' ? 'bg-red-500 animate-pulse' :
                      activity.severity === 'medium' ? 'bg-yellow-500 animate-pulse' :
                      activity.severity === 'low' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm">{activity.message}</p>
                      <p className="text-slate-400 text-xs mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;