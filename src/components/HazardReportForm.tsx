import React, { useState } from 'react';
import { X, MapPin, AlertTriangle, FileText, Send } from 'lucide-react';
import { HazardReport } from '../types';

interface HazardReportFormProps {
  onSubmit: (report: Omit<HazardReport, 'id' | 'timestamp' | 'status'>) => void;
  onClose: () => void;
}

const HazardReportForm: React.FC<HazardReportFormProps> = ({ onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    type: '',
    location: { lat: 0, lng: 0, name: '' },
    severity: 'medium' as const,
    description: '',
    reporter: ''
  });

  const hazardTypes = [
    { value: 'strong-current', label: 'Strong Current/Rip Tide', icon: '🌊' },
    { value: 'marine-life', label: 'Dangerous Marine Life', icon: '🦈' },
    { value: 'weather', label: 'Severe Weather', icon: '⛈️' },
    { value: 'pollution', label: 'Water Pollution', icon: '⚠️' },
    { value: 'debris', label: 'Floating Debris', icon: '🗑️' },
    { value: 'vessel-distress', label: 'Vessel in Distress', icon: '🚢' },
    { value: 'other', label: 'Other Hazard', icon: '❗' }
  ];

  const coastalLocations = [
    { name: 'Mumbai Coast', lat: 19.0760, lng: 72.8777 },
    { name: 'Chennai Marina', lat: 13.0827, lng: 80.2707 },
    { name: 'Goa Beaches', lat: 15.2993, lng: 74.1240 },
    { name: 'Kochi Harbor', lat: 9.9312, lng: 76.2673 },
    { name: 'Puducherry Coast', lat: 11.9416, lng: 79.8083 },
    { name: 'Visakhapatnam Port', lat: 17.6868, lng: 83.2185 },
    { name: 'Thiruvananthapuram', lat: 8.5241, lng: 76.9366 }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.type || !formData.location.name || !formData.description) {
      return;
    }
    
    onSubmit({
      ...formData,
      reporter: formData.reporter || 'Anonymous User'
    });
  };

  const handleLocationSelect = (location: typeof coastalLocations[0]) => {
    setFormData(prev => ({
      ...prev,
      location: {
        lat: location.lat,
        lng: location.lng,
        name: location.name
      }
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div>
            <h2 className="text-2xl font-bold text-white">Report Ocean Hazard</h2>
            <p className="text-slate-400 mt-1">Help keep our waters safe by reporting potential dangers</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Hazard Type */}
          <div>
            <label className="block text-white font-medium mb-3">
              <AlertTriangle className="w-5 h-5 inline mr-2" />
              Hazard Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {hazardTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    formData.type === type.value
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-slate-700 border-slate-600 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">{type.icon}</span>
                    <span className="font-medium">{type.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-white font-medium mb-3">
              <MapPin className="w-5 h-5 inline mr-2" />
              Location
            </label>
            <select
              value={formData.location.name}
              onChange={(e) => {
                const selected = coastalLocations.find(loc => loc.name === e.target.value);
                if (selected) handleLocationSelect(selected);
              }}
              className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              required
            >
              <option value="">Select coastal area...</option>
              {coastalLocations.map((location) => (
                <option key={location.name} value={location.name}>
                  {location.name}
                </option>
              ))}
            </select>
          </div>

          {/* Severity Level */}
          <div>
            <label className="block text-white font-medium mb-3">Severity Level</label>
            <div className="grid grid-cols-4 gap-3">
              {['low', 'medium', 'high', 'critical'].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, severity: level as any }))}
                  className={`p-3 rounded-lg border text-center transition-all font-medium ${
                    formData.severity === level
                      ? level === 'critical' ? 'bg-red-600 border-red-500 text-white' :
                        level === 'high' ? 'bg-orange-600 border-orange-500 text-white' :
                        level === 'medium' ? 'bg-yellow-600 border-yellow-500 text-white' :
                        'bg-green-600 border-green-500 text-white'
                      : 'bg-slate-700 border-slate-600 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-white font-medium mb-3">
              <FileText className="w-5 h-5 inline mr-2" />
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Provide detailed information about the hazard, including what you observed and when..."
              rows={4}
              className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 resize-none"
              required
            />
          </div>

          {/* Reporter Name (Optional) */}
          <div>
            <label className="block text-white font-medium mb-3">Your Name (Optional)</label>
            <input
              type="text"
              value={formData.reporter}
              onChange={(e) => setFormData(prev => ({ ...prev, reporter: e.target.value }))}
              placeholder="Enter your name or organization (optional)"
              className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Emergency Notice */}
          <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-red-400 font-medium">Emergency Situations</h4>
                <p className="text-red-300 text-sm mt-1">
                  For immediate life-threatening emergencies, call <strong>108</strong> (Emergency) or <strong>1554</strong> (Coast Guard) before submitting this report.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 text-slate-300 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!formData.type || !formData.location.name || !formData.description}
              className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-3 rounded-lg font-medium flex items-center space-x-2 hover:from-blue-700 hover:to-teal-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <Send className="w-5 h-5" />
              <span>Submit Report</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HazardReportForm;