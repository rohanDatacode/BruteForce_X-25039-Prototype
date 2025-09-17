export interface HazardReport {
  id: string;
  type: 'strong-current' | 'marine-life' | 'weather' | 'pollution' | 'debris' | 'vessel-distress' | 'other';
  location: {
    lat: number;
    lng: number;
    name: string;
  };
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  timestamp: Date;
  status: 'pending' | 'investigating' | 'verified' | 'active' | 'resolved';
  reporter: string;
  aiScore?: number;
  nlpAnalysis?: {
    sentiment: 'positive' | 'neutral' | 'negative';
    confidence: number;
    keywords: string[];
    isSpam: boolean;
  };
  mediaUrls?: string[];
}

export interface Alert {
  id: string;
  type: 'weather' | 'hazard' | 'emergency' | 'maintenance';
  title: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  timestamp: Date;
  active: boolean;
}

export interface OceanCondition {
  location: string;
  temperature: number;
  waveHeight: number;
  windSpeed: number;
  visibility: number;
  currentSpeed: number;
  timestamp: Date;
}