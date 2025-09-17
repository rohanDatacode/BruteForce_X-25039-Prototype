import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, Clock, MapPin, X, Bell, BellOff, Filter, Search, 
  Volume2, VolumeX, Settings, RefreshCw, Download, Share2, Eye,
  Zap, Activity, TrendingUp, Users, Shield, Target, Navigation,
  Play, Pause, BarChart3, PieChart, Globe, Layers, Maximize2,
  ChevronDown, ChevronUp, Calendar, Hash, Tag
} from 'lucide-react';
import { Alert } from '../types';

interface AlertSystemProps {
  alerts: Alert[];
}

const AlertSystem: React.FC<AlertSystemProps> = ({ alerts }) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'timestamp' | 'severity' | 'location'>('timestamp');
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [viewMode, setViewMode] = useState<'list' | 'grid' | 'map'>('list');
  const [expandedAlerts, setExpandedAlerts] = useState<Set<string>>(new Set());
  const [alertStats, setAlertStats] = useState({
    totalToday: 0,
    criticalActive: 0,
    averageResponseTime: '4.2 min',
    resolutionRate: '94%'
  });

  // Enhanced alert categories
  const alertCategories = [
    { id: 'weather', name: 'Weather', icon: '🌊', color: 'blue' },
    { id: 'hazard', name: 'Ocean Hazard', icon: '⚠️', color: 'orange' },
    { id: 'emergency', name: 'Emergency', icon: '🚨', color: 'red' },
    { id: 'maintenance', name: 'Maintenance', icon: '🔧', color: 'gray' },
    { id: 'marine-life', name: 'Marine Life', icon: '🦈', color: 'green' },
    { id: 'pollution', name: 'Pollution', icon: '☣️', color: 'purple' }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'high': return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'low': return 'text-green-400 bg-green-500/20 border-green-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return '🚨';
      case 'high': return '⚠️';
      case 'medium': return '⚡';
      case 'low': return 'ℹ️';
      default: return '📢';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (diffHours > 0) {
      return `${diffHours} hours ago`;
    } else {
      return `${diffMinutes} minutes ago`;
    }
  };

  // Filter and sort alerts
  const filteredAlerts = alerts
    .filter(alert => {
      const typeMatch = filterType === 'all' || alert.type === filterType;
      const severityMatch = filterSeverity === 'all' || alert.severity === filterSeverity;
      const searchMatch = searchQuery === '' || 
        alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.location.toLowerCase().includes(searchQuery.toLowerCase());
      return typeMatch && severityMatch && searchMatch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'severity':
          const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
          return (severityOrder[b.severity as keyof typeof severityOrder] || 0) - 
                 (severityOrder[a.severity as keyof typeof severityOrder] || 0);
        case 'location':
          return a.location.localeCompare(b.location);
        default:
          return b.timestamp.getTime() - a.timestamp.getTime();
      }
    });

  const activeAlerts = filteredAlerts.filter(alert => alert.active);
  const archivedAlerts = filteredAlerts.filter(alert => !alert.active);

  // Update stats
  useEffect(() => {
    setAlertStats({
      totalToday: alerts.length,
      criticalActive: activeAlerts.filter(a => a.severity === 'critical').length,
      averageResponseTime: '4.2 min',
      resolutionRate: '94%'
    });
  }, [alerts, activeAlerts]);

  // Auto-refresh simulation
  useEffect(() => {
    if (isAutoRefresh) {
      const interval = setInterval(() => {
        // Simulate new alerts or updates
        console.log('Auto-refreshing alerts...');
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [isAutoRefresh]);

  const toggleAlertExpansion = (alertId: string) => {
    const newExpanded = new Set(expandedAlerts);
    if (newExpanded.has(alertId)) {
      newExpanded.delete(alertId);
    } else {
      newExpanded.add(alertId);
    }
    setExpandedAlerts(newExpanded);
  };

  const AlertCard = ({ alert, index }: { alert: Alert; index: number }) => {
    const isExpanded = expandedAlerts.has(alert.id);
    
    return (
      <div
        className={`rounded-2xl border p-6 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl cursor-pointer ${
          getSeverityColor(alert.severity)
        } ${alert.severity === 'critical' ? 'animate-pulse' : ''} ${
          selectedAlert?.id === alert.id ? 'ring-2 ring-blue-500/50' : ''
        }`}
        style={{ animationDelay: `${index * 0.1}s` }}
        onClick={() => setSelectedAlert(alert)}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <span className="text-3xl">{getSeverityIcon(alert.severity)}</span>
              {alert.active && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
              )}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                {alert.title}
              </h3>
              <div className="flex items-center space-x-4 text-sm text-slate-400 mt-1">
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{alert.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{formatTimeAgo(alert.timestamp)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Hash className="w-4 h-4" />
                  <span>{alert.type}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
              alert.severity === 'critical' ? 'bg-red-500 text-white animate-pulse' :
              alert.severity === 'high' ? 'bg-orange-500 text-white' :
              alert.severity === 'medium' ? 'bg-yellow-500 text-white' :
              'bg-green-500 text-white'
            }`}>
              {alert.severity}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleAlertExpansion(alert.id);
              }}
              className="p-1 text-slate-400 hover:text-white transition-colors"
            >
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
        
        <p className="text-white text-lg leading-relaxed mb-4">{alert.message}</p>
        
        {/* Expanded Content */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-slate-700/50 space-y-4 animate-fade-in-up">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-700/30 rounded-lg p-3">
                <div className="text-slate-400 text-xs">Alert ID</div>
                <div className="text-white font-mono text-sm">{alert.id}</div>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-3">
                <div className="text-slate-400 text-xs">Status</div>
                <div className={`font-medium text-sm ${alert.active ? 'text-red-400' : 'text-green-400'}`}>
                  {alert.active ? 'Active' : 'Resolved'}
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                  View Details
                </button>
                <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                  Share
                </button>
              </div>
              <div className="text-slate-400 text-xs">
                Last updated: {formatTimeAgo(alert.timestamp)}
              </div>
            </div>
          </div>
        )}
        
        {alert.severity === 'critical' && (
          <div className="mt-4 bg-red-900/50 border border-red-500/50 rounded-lg p-4">
            <div className="flex items-center space-x-2 text-red-300">
              <AlertTriangle className="w-5 h-5" />
              <span className="font-medium">Emergency Action Required</span>
            </div>
            <p className="text-red-200 text-sm mt-1">
              This is a critical safety alert. Take immediate precautions and follow all safety protocols.
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                Alert Command Center
              </h1>
              <p className="text-slate-400 text-lg">Real-time safety alerts and emergency notifications</p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <div className="flex items-center space-x-2 bg-slate-800/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-slate-700/50">
                <div className={`w-3 h-3 rounded-full ${isAutoRefresh ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
                <span className="text-slate-300 text-sm">
                  {isAutoRefresh ? 'Live Updates' : 'Paused'}
                </span>
                <button
                  onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {isAutoRefresh ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
              </div>
              
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-lg transition-colors ${
                  soundEnabled ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400'
                }`}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all transform hover:scale-105">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>

          {/* Enhanced Stats Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              {
                title: 'Active Alerts',
                value: activeAlerts.length,
                change: '+3',
                trend: 'up',
                icon: <Bell className="w-8 h-8 text-red-400" />,
                color: 'from-red-500 to-red-600',
                description: 'Currently active alerts'
              },
              {
                title: 'Critical Alerts',
                value: alertStats.criticalActive,
                change: '+1',
                trend: 'up',
                icon: <AlertTriangle className="w-8 h-8 text-orange-400" />,
                color: 'from-orange-500 to-orange-600',
                description: 'Requiring immediate attention'
              },
              {
                title: 'Response Time',
                value: alertStats.averageResponseTime,
                change: '-0.3 min',
                trend: 'down',
                icon: <Clock className="w-8 h-8 text-blue-400" />,
                color: 'from-blue-500 to-blue-600',
                description: 'Average response time'
              },
              {
                title: 'Resolution Rate',
                value: alertStats.resolutionRate,
                change: '+2%',
                trend: 'up',
                icon: <Shield className="w-8 h-8 text-green-400" />,
                color: 'from-green-500 to-green-600',
                description: 'Successfully resolved alerts'
              }
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} shadow-lg`}>
                    {stat.icon}
                  </div>
                  <div className={`flex items-center space-x-1 text-sm font-medium ${
                    stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    <TrendingUp className={`w-4 h-4 ${stat.trend === 'down' ? 'rotate-180' : ''}`} />
                    <span>{stat.change}</span>
                  </div>
                </div>
                <div className="mb-2">
                  <p className="text-slate-400 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </div>
                <p className="text-slate-500 text-xs">{stat.description}</p>
              </div>
            ))}
          </div>

          {/* Advanced Controls */}
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex items-center space-x-4">
                <Filter className="w-5 h-5 text-slate-400" />
                <h3 className="text-lg font-semibold text-white">Advanced Filtering</h3>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  <PieChart className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'map' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search alerts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              >
                <option value="all">All Types</option>
                {alertCategories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.icon} {category.name}
                  </option>
                ))}
              </select>
              
              <select
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value)}
                className="bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              >
                <option value="all">All Severities</option>
                <option value="critical">🚨 Critical</option>
                <option value="high">⚠️ High</option>
                <option value="medium">⚡ Medium</option>
                <option value="low">ℹ️ Low</option>
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              >
                <option value="timestamp">Sort by Time</option>
                <option value="severity">Sort by Severity</option>
                <option value="location">Sort by Location</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Alerts Section */}
        {activeAlerts.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <AlertTriangle className="w-6 h-6 mr-2 text-red-400 animate-pulse" />
                Active Alerts
                <span className="ml-3 bg-red-500 text-white text-sm px-3 py-1 rounded-full animate-pulse">
                  {activeAlerts.length}
                </span>
              </h2>
              <button className="text-slate-400 hover:text-white transition-colors">
                <Maximize2 className="w-5 h-5" />
              </button>
            </div>
            
            <div className={`grid gap-6 ${
              viewMode === 'grid' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
            }`}>
              {activeAlerts.map((alert, index) => (
                <AlertCard key={alert.id} alert={alert} index={index} />
              ))}
            </div>
          </div>
        )}

        {/* No Active Alerts */}
        {activeAlerts.length === 0 && (
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-12 border border-slate-700/50 text-center mb-8">
            <BellOff className="w-20 h-20 text-slate-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4">All Clear</h3>
            <p className="text-slate-400 text-lg mb-6">
              No active alerts at this time. All systems are operating normally.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="flex items-center space-x-2 text-green-400">
                <Shield className="w-5 h-5" />
                <span>Ocean conditions are safe</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-400">
                <Activity className="w-5 h-5" />
                <span>Systems monitoring</span>
              </div>
            </div>
          </div>
        )}

        {/* Alert History */}
        {archivedAlerts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <Clock className="w-6 h-6 mr-2 text-slate-400" />
                Recent Alert History
              </h2>
              <div className="flex items-center space-x-2 text-slate-400">
                <span className="text-sm">{archivedAlerts.length} resolved</span>
                <RefreshCw className="w-4 h-4" />
              </div>
            </div>
            
            <div className="space-y-4">
              {archivedAlerts.slice(0, 10).map((alert, index) => (
                <div
                  key={alert.id}
                  className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 opacity-70 hover:opacity-90 transition-all duration-300 hover:scale-[1.01]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl opacity-50">{getSeverityIcon(alert.severity)}</span>
                      <div>
                        <h4 className="text-white font-medium">{alert.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-slate-400 mt-1">
                          <span className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{alert.location}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{formatTimeAgo(alert.timestamp)}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Tag className="w-3 h-3" />
                            <span>{alert.type}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-xs text-slate-500 px-3 py-1 bg-slate-700 rounded-full">
                        Resolved
                      </span>
                      <button className="text-slate-500 hover:text-slate-300 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Alert Detail Modal */}
        {selectedAlert && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-slate-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">Alert Details</h2>
                  <button
                    onClick={() => setSelectedAlert(null)}
                    className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="text-4xl">{getSeverityIcon(selectedAlert.severity)}</span>
                  <div>
                    <h3 className="text-xl font-bold text-white">{selectedAlert.title}</h3>
                    <p className="text-slate-400">{selectedAlert.type} • {selectedAlert.location}</p>
                  </div>
                </div>
                
                <div className="bg-slate-700/30 rounded-lg p-4">
                  <p className="text-white text-lg leading-relaxed">{selectedAlert.message}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-700/30 rounded-lg p-4">
                    <div className="text-slate-400 text-sm">Severity Level</div>
                    <div className={`text-lg font-bold ${
                      selectedAlert.severity === 'critical' ? 'text-red-400' :
                      selectedAlert.severity === 'high' ? 'text-orange-400' :
                      selectedAlert.severity === 'medium' ? 'text-yellow-400' :
                      'text-green-400'
                    }`}>
                      {selectedAlert.severity.toUpperCase()}
                    </div>
                  </div>
                  <div className="bg-slate-700/30 rounded-lg p-4">
                    <div className="text-slate-400 text-sm">Status</div>
                    <div className={`text-lg font-bold ${
                      selectedAlert.active ? 'text-red-400' : 'text-green-400'
                    }`}>
                      {selectedAlert.active ? 'ACTIVE' : 'RESOLVED'}
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors">
                    Take Action
                  </button>
                  <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors">
                    Share Alert
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertSystem;