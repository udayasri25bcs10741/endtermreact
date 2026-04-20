export type JobStatus = 'Applied' | 'Interview Scheduled' | 'Offer Received' | 'Rejected';
export type LocationType = 'Remote' | 'On-site' | 'Hybrid';

export interface JobApplication {
  id: string;
  companyName: string;
  role: string;
  location: string;
  locationType: LocationType;
  salary: number;
  platform: string;
  status: JobStatus;
  appliedDate: string;
  interviewDate?: string;
  notes: string;
  bookmarked: boolean;
  companyLogo?: string;
}

export interface ApplicationStats {
  total: number;
  applied: number;
  interviews: number;
  offers: number;
  rejected: number;
}
