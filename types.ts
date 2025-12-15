export interface CompanyInfo {
  name: string;
  website: string;
  email: string | null;
  phone: string | null;
  location: string | null;
  description: string | null;
}

export interface SearchState {
  isLoading: boolean;
  error: string | null;
  data: CompanyInfo[];
  groundingSources: GroundingSource[];
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export enum SearchStatus {
  IDLE = 'IDLE',
  SEARCHING = 'SEARCHING',
  EXTRACTING = 'EXTRACTING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}