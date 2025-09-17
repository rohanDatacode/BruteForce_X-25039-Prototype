import React, { useState, useEffect } from 'react';
import { Navigation, MapPin, AlertTriangle, Compass, Crosshair, Waves, Wind, Thermometer } from 'lucide-react';
import { HazardReport } from '../types';

interface ARCameraViewProps {
  reports: HazardReport[];
}

const ARCameraView: React.FC<ARCameraViewProps> = ({ reports }) => {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [heading, setHeading] = useState(0);
  const [isCalibrating, setIsCalibrating] = useState(true);
  const [nearbyHazards, setNearbyHazards] = useState<HazardReport[]>([]);

  // Mock geolocation and compass
  useEffect(() => {
    // Simulate getting user location
    setTimeout(() => {
      setUserLocation({ lat: 19.0760, lng: 72.8777 }); // Mumbai Coast
      setIsCalibrating(false);
    }, 2000);

    // Simulate compass heading updates
    const interval = setInterval(() => {
      setHeading(prev => (prev + 1) % 360);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Filter nearby hazards based on user location
  useEffect(() => {
    if (userLocation) {
      // Mock nearby hazards - in real app, this would calculate distance
      const nearby = reports.filter(report => 
        report.status === 'active' || report.status === 'verified'
      ).slice(0, 3);
      setNearbyHazards(nearby);
    }
  }, [userLocation, reports]);

  const getRiskZoneStyle = (severity: string, distance: number) => {
    const baseOpacity = Math.max(0.3, 1 - distance / 100);
    switch (severity) {
      case 'critical':
        return {
          backgroundColor: `rgba(239, 68, 68, ${baseOpacity})`,
          borderColor: 'rgb(239, 68, 68)',
          boxShadow: '0 0 20px rgba(239, 68, 68, 0.5)'
        };
      case 'high':
        return {
          backgroundColor: `rgba(245, 158, 11, ${baseOpacity})`,
          borderColor: 'rgb(245, 158, 11)',
          boxShadow: '0 0 15px rgba(245, 158, 11, 0.4)'
        };
      case 'medium':
        return {
          backgroundColor: `rgba(234, 179, 8, ${baseOpacity})`,
          borderColor: 'rgb(234, 179, 8)',
          boxShadow: '0 0 10px rgba(234, 179, 8, 0.3)'
        };
      default:
        return {
          backgroundColor: `rgba(34, 197, 94, ${baseOpacity})`,
          borderColor: 'rgb(34, 197, 94)',
          boxShadow: '0 0 8px rgba(34, 197, 94, 0.2)'
        };
    }
  };

  if (isCalibrating) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <h2 className="text-xl font-bold text-white mb-2">Initializing AR View</h2>
          <p className="text-slate-400">Getting your location and calibrating compass...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-400 via-blue-600 to-blue-800 overflow-hidden">
      {/* Simulated Camera Background */}
      <div className="absolute inset-0">
        {/* Ocean/Beach Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-blue-400 to-blue-600">
          {/* Animated waves */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-700 to-transparent">
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-white opacity-20 animate-pulse"></div>
            <div className="absolute bottom-2 left-0 right-0 h-4 bg-white opacity-10 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>
          
          {/* Horizon line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-white opacity-30"></div>
        </div>
      </div>

      {/* AR Overlays */}
      <div className="relative z-10 h-screen">
        {/* HUD Header */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/50 to-transparent p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600/80 backdrop-blur-sm rounded-lg p-2">
                <Navigation className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg">AR Ocean View</h1>
                <p className="text-blue-100 text-sm">Live Risk Assessment</p>
              </div>
            </div>
            
            {/* Compass */}
            <div className="bg-black/50 backdrop-blur-sm rounded-full p-3">
              <div className="relative w-12 h-12">
                <Compass className="w-12 h-12 text-white" style={{ transform: `rotate(${heading}deg)` }} />
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-3 bg-red-500"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Center Crosshair */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <Crosshair className="w-8 h-8 text-white opacity-50" />
        </div>

        {/* AR Risk Zone Overlays */}
        {nearbyHazards.map((hazard, index) => {
          const positions = [
            { top: '30%', left: '20%', distance: 50 },
            { top: '40%', right: '25%', distance: 75 },
            { bottom: '35%', left: '30%', distance: 100 }
          ];
          
          const position = positions[index] || positions[0];
          const riskStyle = getRiskZoneStyle(hazard.severity, position.distance);

          return (
            <div
              key={hazard.id}
              className="absolute animate-pulse"
              style={position}
            >
              {/* Risk Zone Boundary */}
              <div
                className="relative border-2 border-dashed rounded-lg p-4 backdrop-blur-sm"
                style={riskStyle}
              >
                {/* 3D Floating Label */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm font-bold whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span>
                      {hazard.severity === 'critical' ? 'CRITICAL ZONE' :
                       hazard.severity === 'high' ? 'HIGH RISK ZONE' :
                       hazard.severity === 'medium' ? 'CAUTION ZONE' :
                       'LOW RISK ZONE'}
                    </span>
                  </div>
                  <div className="text-xs opacity-80 mt-1">
                    {hazard.type === 'strong-current' ? 'Strong Current Detected' :
                     hazard.type === 'marine-life' ? 'Marine Life Warning' :
                     hazard.type === 'weather' ? 'Weather Hazard' :
                     'Ocean Hazard'}
                  </div>
                </div>

                {/* Distance Indicator */}
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-blue-600/80 backdrop-blur-sm text-white px-2 py-1 rounded text-xs">
                  {position.distance}m away
                </div>

                {/* Pulsing Center Dot */}
                <div className="w-4 h-4 bg-white rounded-full animate-ping mx-auto"></div>
              </div>

              {/* Connecting Line to Hazard */}
              <div 
                className="absolute top-1/2 left-1/2 w-px bg-white opacity-50"
                style={{
                  height: '50px',
                  transform: 'translateX(-50%) rotate(45deg)',
                  transformOrigin: 'top'
                }}
              ></div>
            </div>
          );
        })}

        {/* Environmental Data Overlay */}
        <div className="absolute bottom-20 left-4 right-4">
          <div className="bg-black/50 backdrop-blur-sm rounded-xl p-4">
            <h3 className="text-white font-bold mb-3 flex items-center">
              <Waves className="w-5 h-5 mr-2" />
              Live Ocean Conditions
            </h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <Thermometer className="w-6 h-6 text-blue-400 mx-auto mb-1" />
                <div className="text-white font-bold">28°C</div>
                <div className="text-blue-200 text-xs">Water Temp</div>
              </div>
              <div>
                <Waves className="w-6 h-6 text-teal-400 mx-auto mb-1" />
                <div className="text-white font-bold">1.5m</div>
                <div className="text-teal-200 text-xs">Wave Height</div>
              </div>
              <div>
                <Wind className="w-6 h-6 text-green-400 mx-auto mb-1" />
                <div className="text-white font-bold">15 km/h</div>
                <div className="text-green-200 text-xs">Wind Speed</div>
              </div>
            </div>
          </div>
        </div>

        {/* Location Info */}
        <div className="absolute top-20 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center space-x-2 text-white">
            <MapPin className="w-4 h-4" />
            <div>
              <div className="font-bold text-sm">Mumbai Coast</div>
              <div className="text-xs opacity-80">19.0760°N, 72.8777°E</div>
            </div>
          </div>
        </div>

        {/* Safety Status */}
        <div className="absolute top-20 right-4">
          <div className={`px-4 py-2 rounded-lg font-bold text-sm ${
            nearbyHazards.some(h => h.severity === 'critical') 
              ? 'bg-red-600/80 text-white' 
              : nearbyHazards.some(h => h.severity === 'high')
              ? 'bg-orange-600/80 text-white'
              : 'bg-green-600/80 text-white'
          } backdrop-blur-sm`}>
            {nearbyHazards.some(h => h.severity === 'critical') 
              ? '⚠️ DANGER' 
              : nearbyHazards.some(h => h.severity === 'high')
              ? '⚡ CAUTION'
              : '✅ SAFE'}
          </div>
        </div>

        {/* Instructions */}
        <div className="absolute bottom-4 left-4 right-4 text-center">
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3">
            <p className="text-white text-sm">
              Point your camera at the ocean to see real-time hazard overlays
            </p>
            <p className="text-blue-200 text-xs mt-1">
              Move your device to explore different areas
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ARCameraView;