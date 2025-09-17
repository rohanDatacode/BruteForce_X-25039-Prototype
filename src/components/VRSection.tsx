import React, { useState, useEffect } from 'react';
import { Eye, Navigation, Compass, Zap, Globe, Target, Layers, Settings, Play, Pause, RotateCcw, AlertTriangle } from 'lucide-react';
import { HazardReport } from '../types';

interface VRSectionProps {
  reports: HazardReport[];
}

const VRSection: React.FC<VRSectionProps> = ({ reports }) => {
  const [isVRActive, setIsVRActive] = useState(false);
  const [vrMode, setVrMode] = useState<'ocean' | 'satellite' | 'underwater'>('ocean');
  const [rotation, setRotation] = useState({ x: 0, y: 0, z: 0 });
  const [isRotating, setIsRotating] = useState(true);

  useEffect(() => {
    if (isRotating) {
      const interval = setInterval(() => {
        setRotation(prev => ({
          x: prev.x + 0.5,
          y: prev.y + 0.3,
          z: prev.z + 0.1
        }));
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isRotating]);

  const vrEnvironments = [
    {
      id: 'ocean',
      name: 'Ocean Surface',
      description: 'Navigate above water with real-time hazard visualization',
      color: 'from-blue-500 to-cyan-500',
      icon: <Navigation className="w-6 h-6" />
    },
    {
      id: 'satellite',
      name: 'Satellite View',
      description: 'Bird\'s eye view of coastal areas and weather patterns',
      color: 'from-green-500 to-emerald-500',
      icon: <Globe className="w-6 h-6" />
    },
    {
      id: 'underwater',
      name: 'Underwater',
      description: 'Explore underwater hazards and marine life patterns',
      color: 'from-purple-500 to-indigo-500',
      icon: <Layers className="w-6 h-6" />
    }
  ];

  const VREnvironment = () => {
    const baseStyle = "absolute inset-0 transition-all duration-1000 ease-in-out";
    
    switch (vrMode) {
      case 'ocean':
        return (
          <div className={`${baseStyle} bg-gradient-to-b from-sky-400 via-blue-500 to-blue-700`}>
            {/* Ocean Waves */}
            <div className="absolute bottom-0 left-0 right-0 h-32">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-800 to-transparent">
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-white opacity-20 animate-pulse rounded-full"></div>
                <div className="absolute bottom-2 left-0 right-0 h-4 bg-white opacity-10 animate-pulse rounded-full" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
            {/* Floating Hazard Markers */}
            {reports.slice(0, 3).map((report, index) => (
              <div
                key={report.id}
                className="absolute animate-bounce"
                style={{
                  left: `${20 + index * 25}%`,
                  top: `${30 + index * 15}%`,
                  animationDelay: `${index * 0.5}s`,
                  transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
                }}
              >
                <div className={`w-8 h-8 rounded-full ${
                  report.severity === 'critical' ? 'bg-red-500 shadow-red-500/50' :
                  report.severity === 'high' ? 'bg-orange-500 shadow-orange-500/50' :
                  'bg-yellow-500 shadow-yellow-500/50'
                } shadow-2xl animate-pulse`}></div>
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {report.location.name}
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'satellite':
        return (
          <div className={`${baseStyle} bg-gradient-to-br from-green-800 via-blue-900 to-slate-900`}>
            {/* Satellite Grid */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDU5LCA3MywgOTUsIDAuMykiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50"></div>
            {/* Coastline */}
            <div className="absolute bottom-1/4 left-0 right-0 h-2 bg-yellow-500 opacity-60 rounded-full"></div>
            {/* Weather Patterns */}
            <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-white opacity-20 rounded-full animate-spin" style={{ animationDuration: '10s' }}></div>
            <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-red-500 opacity-30 rounded-full animate-pulse"></div>
          </div>
        );
      
      case 'underwater':
        return (
          <div className={`${baseStyle} bg-gradient-to-b from-blue-900 via-indigo-900 to-slate-900`}>
            {/* Underwater Particles */}
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 3}s`
                }}
              />
            ))}
            {/* Marine Life Indicators */}
            <div className="absolute top-1/3 left-1/4 w-6 h-6 bg-green-500 rounded-full animate-bounce"></div>
            <div className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-orange-500 rounded-full animate-pulse"></div>
            {/* Underwater Hazards */}
            <div className="absolute bottom-1/4 left-1/2 w-12 h-12 bg-red-500 opacity-60 rounded-full animate-ping"></div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Virtual Reality Ocean Monitoring
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto">
            Immersive 3D visualization of ocean hazards and environmental data
          </p>
        </div>

        {/* VR Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <div className="lg:col-span-3">
            {/* Main VR Viewport */}
            <div className="relative bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
              <div className="aspect-video relative">
                {/* VR Environment */}
                <div 
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    transform: `perspective(1000px) rotateX(${rotation.x * 0.1}deg) rotateY(${rotation.y * 0.1}deg)`
                  }}
                >
                  <VREnvironment />
                </div>

                {/* VR HUD Overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Crosshair */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <Target className="w-8 h-8 text-white opacity-50" />
                  </div>
                  
                  {/* HUD Elements */}
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center space-x-2 text-white text-sm">
                      <Compass className="w-4 h-4" />
                      <span>N 19.0760°</span>
                    </div>
                  </div>
                  
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
                    <div className="text-white text-sm">
                      <div className="flex items-center space-x-2">
                        <Eye className="w-4 h-4" />
                        <span>VR Mode: {vrMode}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
                    <div className="text-white text-xs">
                      <div>Active Hazards: {reports.filter(r => r.status === 'active').length}</div>
                      <div>Visibility: 8.5 km</div>
                    </div>
                  </div>
                </div>

                {/* VR Controls Overlay */}
                <div className="absolute bottom-4 right-4 flex space-x-2">
                  <button
                    onClick={() => setIsRotating(!isRotating)}
                    className="bg-black/50 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-black/70 transition-colors"
                  >
                    {isRotating ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => setRotation({ x: 0, y: 0, z: 0 })}
                    className="bg-black/50 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-black/70 transition-colors"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* VR Control Panel */}
          <div className="space-y-6">
            {/* Environment Selection */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                VR Environment
              </h3>
              <div className="space-y-3">
                {vrEnvironments.map((env) => (
                  <button
                    key={env.id}
                    onClick={() => setVrMode(env.id as any)}
                    className={`w-full p-3 rounded-lg border text-left transition-all ${
                      vrMode === env.id
                        ? 'bg-gradient-to-r ' + env.color + ' text-white border-transparent'
                        : 'bg-slate-700 border-slate-600 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {env.icon}
                      <div>
                        <div className="font-medium">{env.name}</div>
                        <div className="text-xs opacity-80">{env.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* VR Stats */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                VR Analytics
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Immersion Level</span>
                    <span className="text-green-400">94%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Data Accuracy</span>
                    <span className="text-blue-400">98%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '98%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Render Quality</span>
                    <span className="text-purple-400">Ultra</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Enter Full VR
                </button>
                <button className="w-full bg-slate-700 text-white py-2 rounded-lg hover:bg-slate-600 transition-colors">
                  Share View
                </button>
                <button className="w-full bg-slate-700 text-white py-2 rounded-lg hover:bg-slate-600 transition-colors">
                  Export Data
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* VR Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Real-time Hazards",
              description: "3D visualization of active ocean hazards",
              icon: <AlertTriangle className="w-8 h-8" />,
              color: "from-red-500 to-orange-500"
            },
            {
              title: "Weather Patterns",
              description: "Immersive weather system visualization",
              icon: <Globe className="w-8 h-8" />,
              color: "from-blue-500 to-cyan-500"
            },
            {
              title: "Marine Life",
              description: "Interactive marine ecosystem data",
              icon: <Layers className="w-8 h-8" />,
              color: "from-green-500 to-emerald-500"
            },
            {
              title: "Navigation Aid",
              description: "VR-assisted safe route planning",
              icon: <Navigation className="w-8 h-8" />,
              color: "from-purple-500 to-pink-500"
            }
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-all hover:scale-105"
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                <div className="text-white">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VRSection;