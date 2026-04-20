import { format } from 'date-fns';

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString: string) => {
  try {
    return format(new Date(dateString), 'MMM dd, yyyy');
  } catch {
    return dateString;
  }
};

export const getLogoUrl = (companyName: string) => {
  // Simple heuristic: remove spaces, lowercase, add .com
  const domain = companyName.toLowerCase().replace(/\s+/g, '') + '.com';
  return `https://logo.clearbit.com/${domain}`;
};
