export type UserRole = 
  | 'visitor' 
  | 'student' 
  | 'researcher' 
  | 'ecologist' 
  | 'activist' 
  | 'admin';

export type VerificationStatus = 
  | 'verified_data' 
  | 'official_source' 
  | 'research' 
  | 'community_report' 
  | 'unverified_observation' 
  | 'under_review' 
  | 'verified' 
  | 'unverified' 
  | 'disputed';

export type EnvironmentalCategory = 
  | 'Air Quality' 
  | 'Temperature' 
  | 'Rainfall' 
  | 'Wildfires' 
  | 'Flood Events' 
  | 'Drought' 
  | 'Forest / Land Cover' 
  | 'Water Stress' 
  | 'Protected Areas' 
  | 'Ocean' 
  | 'Biodiversity' 
  | 'Conservation' 
  | 'Pollution' 
  | 'Policy' 
  | 'Energy' 
  | 'Agriculture' 
  | 'Geology' 
  | 'Natural Disasters'
  | 'Climate'
  | 'Coastal';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface GeographicLocation {
  countryCode: string;
  countryName: string;
  stateProvince?: string;
  region?: string;
  city?: string;
  coordinates: Coordinates;
}

export interface EnvironmentalMetric {
  aqi: number; // Air Quality Index
  aqiStatus: 'Good' | 'Moderate' | 'Unhealthy for Sensitive Groups' | 'Unhealthy' | 'Very Unhealthy' | 'Hazardous';
  temperatureC: number;
  temperatureTrend: 'rising' | 'stable' | 'cooling';
  rainfallMm: number;
  waterStressIndex: number; // 0 - 100
  forestCoverPct: number;
  co2Ppm: number;
  oceanTempC?: number;
  lastUpdated: string;
  source: string;
}

export interface EnvironmentalEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  category: EnvironmentalCategory;
  severity: 'low' | 'moderate' | 'high' | 'severe';
  verificationStatus: VerificationStatus;
  source: string;
  location: GeographicLocation;
  metricsSummary?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  source: string;
  sourceUrl: string;
  category: EnvironmentalCategory;
  location: GeographicLocation;
  imageUrl?: string;
  verificationStatus: VerificationStatus;
  relatedResearchIds?: string[];
  relatedEventIds?: string[];
  tags: string[];
}

export interface ResearchPaper {
  id: string;
  title: string;
  abstract: string;
  authors: string[];
  institution: string;
  publishedAt: string;
  category: EnvironmentalCategory;
  geographicRegion: string;
  pdfUrl?: string;
  datasetUrl?: string;
  citationsCount: number;
  keywords: string[];
  referencesCount: number;
}

export interface ResearcherProfile {
  id: string;
  name: string;
  handle: string;
  title: string;
  institution: string;
  avatar: string;
  researchAreas: string[];
  geographicFocus: string[];
  publicationsCount: number;
  projectsCount: number;
  followersCount: number;
  verified: boolean;
  bio: string;
}

export interface CommunityPost {
  id: string;
  author: {
    name: string;
    handle: string;
    role: UserRole;
    verified: boolean;
    avatar: string;
    institution?: string;
  };
  content: string;
  createdAt: string;
  location?: GeographicLocation;
  imageUrl?: string;
  documentUrl?: string;
  researchRefTitle?: string;
  category?: EnvironmentalCategory;
  likesCount: number;
  commentsCount: number;
  repostsCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
}

export interface Observation {
  id: string;
  title: string;
  category: 'Wildlife' | 'Pollution' | 'Deforestation' | 'Water' | 'Fire' | 'Coastal' | 'Agriculture' | 'Biodiversity' | 'Other';
  location: GeographicLocation;
  date: string;
  description: string;
  imageUrls: string[];
  supportingDocName?: string;
  supportingDocUrl?: string;
  status: 'SUBMITTED' | 'UNDER REVIEW' | 'VERIFIED' | 'UNVERIFIED' | 'DISPUTED';
  reporter: {
    name: string;
    role: UserRole;
    handle: string;
  };
  verifiedBy?: string;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'CRITICAL' | 'SEVERE' | 'WARNING' | 'INFO' | 'MODERATE';
  location: GeographicLocation;
  category: EnvironmentalCategory;
  issuingAuthority?: string;
  source: string;
  issuedAt: string;
  active: boolean;
  recommendedAction?: string;
}

export type EnvironmentalAlert = Alert;

export interface SavedCollection {
  id: string;
  name: string;
  description: string;
  itemCount: number;
  createdAt: string;
  tags: string[];
  items: Array<{
    id: string;
    type: 'article' | 'research' | 'event' | 'observation';
    title: string;
    subtitle: string;
  }>;
}

export interface CountryDetail {
  code: string; // e.g. "IN", "JP", "BR"
  name: string;
  officialName: string;
  flagEmoji: string;
  coordinates: Coordinates;
  metrics: EnvironmentalMetric;
  overview: string;
  keyRegions: Array<{
    name: string;
    type: string; // State / Province / District
    aqi: number;
    tempC: number;
    coordinates: Coordinates;
  }>;
  historicalAqi: Array<{ year: string; value: number }>;
  historicalTemp: Array<{ year: string; value: number }>;
  historicalRainfall: Array<{ month: string; value: number }>;
}

export interface AskEarthMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  sources?: Array<{
    title: string;
    type: string;
    url?: string;
  }>;
}
