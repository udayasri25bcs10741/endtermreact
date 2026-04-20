import React, { createContext, useContext, useMemo, useEffect } from 'react';
import { JobApplication, JobStatus } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface ApplicationContextType {
  applications: JobApplication[];
  addApplication: (app: Omit<JobApplication, 'id'>) => void;
  updateApplication: (id: string, app: Partial<JobApplication>) => void;
  deleteApplication: (id: string) => void;
  toggleBookmark: (id: string) => void;
}

const MOCK_DATA: JobApplication[] = [
  {
    id: '1',
    companyName: 'Google',
    role: 'Frontend Developer',
    location: 'Mountain View, CA',
    locationType: 'On-site',
    salary: 165000,
    platform: 'LinkedIn',
    status: 'Interview Scheduled',
    appliedDate: '2024-03-15',
    interviewDate: '2024-04-20',
    notes: 'Preparation: System design and coding puzzles.',
    bookmarked: true,
  },
  {
    id: '2',
    companyName: 'Stripe',
    role: 'Software Engineer',
    location: 'Remote',
    locationType: 'Remote',
    salary: 155000,
    platform: 'Referral',
    status: 'Applied',
    appliedDate: '2024-03-20',
    notes: 'Referred by John Doe.',
    bookmarked: false,
  },
  {
    id: '3',
    companyName: 'Meta',
    role: 'Product Engineer',
    location: 'Menlo Park, CA',
    locationType: 'On-site',
    salary: 180000,
    platform: 'Company Website',
    status: 'Offer Received',
    appliedDate: '2024-02-10',
    notes: 'Equity package looks promising.',
    bookmarked: true,
  },
  {
    id: '4',
    companyName: 'Netflix',
    role: 'UI Engineer',
    location: 'Los Gatos, CA',
    locationType: 'Hybrid',
    salary: 210000,
    platform: 'LinkedIn',
    status: 'Rejected',
    appliedDate: '2024-01-25',
    notes: 'Generic rejection after final round.',
    bookmarked: false,
  }
];

const ApplicationContext = createContext<ApplicationContextType | undefined>(undefined);

export const ApplicationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [applications, setApplications] = useLocalStorage<JobApplication[]>('job_applications', []);

  useEffect(() => {
    if (applications.length === 0) {
      setApplications(MOCK_DATA);
    }
  }, []);

  const addApplication = (app: Omit<JobApplication, 'id'>) => {
    const newApp: JobApplication = {
      ...app,
      id: Math.random().toString(36).substr(2, 9),
    };
    setApplications([...applications, newApp]);
  };

  const updateApplication = (id: string, updatedFields: Partial<JobApplication>) => {
    setApplications(applications.map(app => (app.id === id ? { ...app, ...updatedFields } : app)));
  };

  const deleteApplication = (id: string) => {
    setApplications(applications.filter(app => app.id !== id));
  };

  const toggleBookmark = (id: string) => {
    setApplications(applications.map(app => (app.id === id ? { ...app, bookmarked: !app.bookmarked } : app)));
  };

  const value = useMemo(() => ({
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    toggleBookmark,
  }), [applications]);

  return <ApplicationContext.Provider value={value}>{children}</ApplicationContext.Provider>;
};

export const useApplications = () => {
  const context = useContext(ApplicationContext);
  if (context === undefined) {
    throw new Error('useApplications must be used within an ApplicationProvider');
  }
  return context;
};
