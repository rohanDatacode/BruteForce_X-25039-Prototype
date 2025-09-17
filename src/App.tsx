import React, { useState, useEffect } from 'react';
import { AlertTriangle, MapPin, Waves, Phone, Shield, Users, TrendingUp, Settings, Bell, Plus, Camera, Navigation, Menu, X } from 'lucide-react';
import HeroPage from './components/HeroPage';
import Dashboard from './components/Dashboard';
import HazardReportForm from './components/HazardReportForm';
import AlertSystem from './components/AlertSystem';
import CitizenApp from './components/CitizenApp';
import ARCameraView from './components/ARCameraView';
import AnalystDashboard from './components/AnalystDashboard';
import AnalystLogin from './components/AnalystLogin';
import { HazardReport, Alert, OceanCondition } from './types';

function App() {
  const [activeView, setActiveView] = useState<'hero' | 'dashboard' | 'citizen' | 'ar-camera' | 'analyst' | 'alerts'>('hero');
  const [reports, setReports] = useState<HazardReport[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [showReportForm, setShowReportForm] = useState(false);
  const [citizenReports, setCitizenReports] = useState(0);
  const [socialMediaData, setSocialMediaData] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAnalystAuthenticated, setIsAnalystAuthenticated] = useState(false);

  // Mock data initialization
  useEffect(() => {
    // Sample hazard reports
    const mockReports: HazardReport[] = [
      {
        id: '1',
        type: 'strong-current',
        location: { lat: 19.0760, lng: 72.8777, name: 'Mumbai Coast' },
        severity: 'high',
        description: 'Dangerous rip currents observed near Juhu Beach',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        status: 'verified',
        reporter: 'Coastal Guard Station 1'
      },
      {
        id: '2',
        type: 'marine-life',
        location: { lat: 11.9416, lng: 79.8083, name: 'Puducherry' },
        severity: 'medium',
        description: 'Jellyfish swarm reported in shallow waters',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        status: 'investigating',
        reporter: 'Local Fisherman'
      },
      {
        id: '3',
        type: 'weather',
        location: { lat: 8.5241, lng: 76.9366, name: 'Thiruvananthapuram' },
        severity: 'high',
        description: 'High winds and rough seas, small craft advisory',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        status: 'active',
        reporter: 'Weather Station'
      }
    ];

    // Sample alerts
    const mockAlerts: Alert[] = [
      {
        id: 'alert-1',
        type: 'weather',
        title: 'Cyclone Warning',
        message: 'Tropical cyclone approaching Gujarat coast. All marine activities suspended.',
        severity: 'critical',
        location: 'Gujarat Coast',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        active: true
      },
      {
        id: 'alert-2',
        type: 'hazard',
        title: 'Strong Current Alert',
        message: 'Dangerous rip currents detected at multiple Mumbai beaches.',
        severity: 'high',
        location: 'Mumbai',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        active: true
      }
    ];

    setReports(mockReports);
    setAlerts(mockAlerts);
    setCitizenReports(156);
    setSocialMediaData(342);
  }, []);

  const addReport = (report: Omit<HazardReport, 'id' | 'timestamp' | 'status'>) => {
    const newReport: HazardReport = {
      ...report,
      id: Date.now().toString(),
      timestamp: new Date(),
      status: 'pending'
    };
    setReports(prev => [newReport, ...prev]);
    setShowReportForm(false);
    setCitizenReports(prev => prev + 1);
  };

  const handleAnalystLogin = (credentials: { username: string; password: string }) => {
    setIsAnalystAuthenticated(true);
  };

  const handleAnalystLogout = () => {
    setIsAnalystAuthenticated(false);
  };

  if (activeView === 'hero') {
    return <HeroPage onNavigate={setActiveView} />;
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800/95 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2 sm:space-x-3 cursor-pointer" onClick={() => setActiveView('hero')}>
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-600 rounded-lg">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">OceanSafe AI</h1>
                <p className="text-sm text-slate-400">Ocean Safety Monitoring</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-1">
              <button
                onClick={() => setActiveView('hero')}
                className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors text-sm lg:text-base ${
                  activeView === 'hero'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setActiveView('dashboard')}
                className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors text-sm lg:text-base ${
                  activeView === 'dashboard'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveView('citizen')}
                className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors text-sm lg:text-base ${
                  activeView === 'citizen'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Camera className="w-4 h-4" />
                  <span className="hidden lg:inline">Citizen App</span>
                </div>
              </button>
              <button
                onClick={() => setActiveView('ar-camera')}
                className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors text-sm lg:text-base ${
                  activeView === 'ar-camera'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Navigation className="w-4 h-4" />
                  <span className="hidden lg:inline">AR View</span>
                </div>
              </button>
              <button
                onClick={() => setActiveView('analyst')}
                className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors text-sm lg:text-base ${
                  activeView === 'analyst'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4" />
                  <span className="hidden lg:inline">Analyst</span>
                </div>
              </button>
              <button
                onClick={() => setActiveView('alerts')}
                className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors text-sm lg:text-base ${
                  activeView === 'alerts'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Bell className="w-4 h-4" />
                  <span className="hidden lg:inline">Alerts</span>
                  {alerts.filter(a => a.active).length > 0 && (
                    <span className="bg-red-500 text-xs px-2 py-1 rounded-full">
                      {alerts.filter(a => a.active).length}
                    </span>
                  )}
                </div>
              </button>
            </nav>

            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveView('hero')}>
              <button 
                className="md:hidden p-2 text-slate-400 hover:text-white transition-colors flex-shrink-0"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <button className="p-2 text-slate-400 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <button
                onClick={() => setShowReportForm(true)}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 sm:px-4 py-2 rounded-lg font-medium flex items-center space-x-2 hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 text-sm"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Report Hazard</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className={`md:hidden bg-slate-800/95 backdrop-blur-md border-b border-slate-700/50 transition-all duration-300 ${
        mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
      }`}>
        <div className="flex overflow-x-auto px-4 py-2">
          <button
            onClick={() => { setActiveView('hero'); setMobileMenuOpen(false); }}
            className={`flex-shrink-0 py-3 px-4 text-center font-medium transition-colors ${
              activeView === 'hero'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => { setActiveView('dashboard'); setMobileMenuOpen(false); }}
            className={`flex-shrink-0 py-3 px-4 text-center font-medium transition-colors ${
              activeView === 'dashboard'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => { setActiveView('citizen'); setMobileMenuOpen(false); }}
            className={`flex-shrink-0 py-3 px-4 text-center font-medium transition-colors ${
              activeView === 'citizen'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Citizen
          </button>
          <button
            onClick={() => { setActiveView('ar-camera'); setMobileMenuOpen(false); }}
            className={`flex-shrink-0 py-3 px-4 text-center font-medium transition-colors ${
              activeView === 'ar-camera'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            AR View
          </button>
          <button
            onClick={() => { setActiveView('analyst'); setMobileMenuOpen(false); }}
            className={`flex-shrink-0 py-3 px-4 text-center font-medium transition-colors ${
              activeView === 'analyst'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Analyst
          </button>
          <button
            onClick={() => { setActiveView('alerts'); setMobileMenuOpen(false); }}
            className={`flex-shrink-0 py-3 px-4 text-center font-medium transition-colors ${
              activeView === 'alerts'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Alerts {alerts.filter(a => a.active).length > 0 && `(${alerts.filter(a => a.active).length})`}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {activeView === 'dashboard' && <Dashboard reports={reports} />}
        {activeView === 'citizen' && <CitizenApp onSubmitReport={addReport} />}
        {activeView === 'ar-camera' && <ARCameraView reports={reports} />}
        {activeView === 'analyst' && !isAnalystAuthenticated && (
          <AnalystLogin onLogin={handleAnalystLogin} />
        )}
        {activeView === 'analyst' && isAnalystAuthenticated && (
          <AnalystDashboard 
            reports={reports} 
            citizenReports={citizenReports}
            socialMediaData={socialMediaData}
            onLogout={handleAnalystLogout}
          />
        )}
        {activeView === 'alerts' && <AlertSystem alerts={alerts} />}
      </main>

      {/* Report Hazard Modal */}
      {showReportForm && (
        <HazardReportForm
          onSubmit={addReport}
          onClose={() => setShowReportForm(false)}
        />
      )}

      {/* Emergency Contact Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-red-600 to-red-700 text-white p-2 flex items-center justify-center space-x-4 text-sm shadow-lg backdrop-blur-sm z-50">
        <Phone className="w-4 h-4" />
        <span>Emergency: 108 | Coast Guard: 1554 | Maritime Rescue: 1555</span>
      </div>
    </div>
  );
}

export default App;