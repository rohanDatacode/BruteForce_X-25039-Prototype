import React, { useState, useRef } from 'react';
import { Camera, Upload, Image, MapPin, AlertTriangle, Send, X, CheckCircle } from 'lucide-react';
import { HazardReport } from '../types';

interface CitizenAppProps {
  onSubmitReport: (report: Omit<HazardReport, 'id' | 'timestamp' | 'status'>) => void;
}

const CitizenApp: React.FC<CitizenAppProps> = ({ onSubmitReport }) => {
  const [selectedMedia, setSelectedMedia] = useState<File | null>(null);
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    type: '',
    location: { lat: 0, lng: 0, name: '' },
    severity: 'medium' as const,
    description: '',
    reporter: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleMediaSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedMedia(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setMediaPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.type || !formData.location.name || !formData.description) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onSubmitReport({
      ...formData,
      reporter: formData.reporter || 'Citizen Reporter'
    });

    setIsSubmitting(false);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setSelectedMedia(null);
      setMediaPreview(null);
      setFormData({
        type: '',
        location: { lat: 0, lng: 0, name: '' },
        severity: 'medium',
        description: '',
        reporter: ''
      });
    }, 3000);
  };

  const removeMedia = () => {
    setSelectedMedia(null);
    setMediaPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-800 rounded-2xl p-8 text-center max-w-md w-full border border-slate-700">
          <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Report Submitted!</h2>
          <p className="text-slate-400 mb-4">
            Thank you for helping keep our waters safe. Your report has been received and will be reviewed by our safety team.
          </p>
          <div className="bg-green-900/30 border border-green-500/50 rounded-lg p-3">
            <p className="text-green-300 text-sm">
              Report ID: #{Date.now().toString().slice(-6)}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 pb-20">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-600 rounded-full mx-auto mb-4">
            <Camera className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Citizen Reporter</h1>
          <p className="text-slate-400">Help keep our waters safe by reporting hazards with photo/video evidence</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Media Upload Section */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Upload className="w-6 h-6 mr-2" />
              Upload Photo/Video
            </h3>
            
            {!mediaPreview ? (
              <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-slate-500 transition-colors">
                <div className="space-y-4">
                  <div className="flex justify-center space-x-4">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 hover:bg-blue-700 transition-colors"
                    >
                      <Camera className="w-5 h-5" />
                      <span>Take Photo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-teal-600 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 hover:bg-teal-700 transition-colors"
                    >
                      <Image className="w-5 h-5" />
                      <span>Gallery</span>
                    </button>
                  </div>
                  <p className="text-slate-400 text-sm">
                    Capture or select a photo/video of the hazard
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative">
                <div className="rounded-lg overflow-hidden bg-slate-700">
                  {selectedMedia?.type.startsWith('video/') ? (
                    <video
                      src={mediaPreview}
                      controls
                      className="w-full h-64 object-cover"
                    />
                  ) : (
                    <img
                      src={mediaPreview}
                      alt="Selected media"
                      className="w-full h-64 object-cover"
                    />
                  )}
                </div>
                <button
                  type="button"
                  onClick={removeMedia}
                  className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleMediaSelect}
              className="hidden"
            />
          </div>

          {/* Hazard Type */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <label className="block text-white font-medium mb-4">
              <AlertTriangle className="w-5 h-5 inline mr-2" />
              Hazard Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {hazardTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                  className={`p-4 rounded-lg border text-left transition-all ${
                    formData.type === type.value
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-slate-700 border-slate-600 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{type.icon}</span>
                    <span className="font-medium">{type.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <label className="block text-white font-medium mb-4">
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
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <label className="block text-white font-medium mb-4">Severity Level</label>
            <div className="space-y-3">
              <input
                type="range"
                min="0"
                max="3"
                value={
                  formData.severity === 'low' ? 0 :
                  formData.severity === 'medium' ? 1 :
                  formData.severity === 'high' ? 2 : 3
                }
                onChange={(e) => {
                  const severityMap = ['low', 'medium', 'high', 'critical'];
                  setFormData(prev => ({ ...prev, severity: severityMap[parseInt(e.target.value)] as any }));
                }}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm">
                <span className={`${formData.severity === 'low' ? 'text-green-400 font-bold' : 'text-slate-400'}`}>
                  Low
                </span>
                <span className={`${formData.severity === 'medium' ? 'text-yellow-400 font-bold' : 'text-slate-400'}`}>
                  Medium
                </span>
                <span className={`${formData.severity === 'high' ? 'text-orange-400 font-bold' : 'text-slate-400'}`}>
                  High
                </span>
                <span className={`${formData.severity === 'critical' ? 'text-red-400 font-bold' : 'text-slate-400'}`}>
                  Critical
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <label className="block text-white font-medium mb-4">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe what you observed, when it happened, and any immediate dangers..."
              rows={4}
              className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 resize-none"
              required
            />
          </div>

          {/* Reporter Name */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <label className="block text-white font-medium mb-4">Your Name (Optional)</label>
            <input
              type="text"
              value={formData.reporter}
              onChange={(e) => setFormData(prev => ({ ...prev, reporter: e.target.value }))}
              placeholder="Enter your name (optional)"
              className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!formData.type || !formData.location.name || !formData.description || isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 hover:from-blue-700 hover:to-teal-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Submitting Report...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Submit Hazard Report</span>
              </>
            )}
          </button>
        </form>

        {/* Emergency Notice */}
        <div className="bg-red-900/30 border border-red-500/50 rounded-xl p-6 mt-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-red-400 font-bold text-lg">Emergency Situations</h4>
              <p className="text-red-300 mt-1">
                For immediate life-threatening emergencies, call <strong>108</strong> (Emergency) or <strong>1554</strong> (Coast Guard) before submitting this report.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CitizenApp;