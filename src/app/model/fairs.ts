import fairsData from './fairs.json';

export interface Fair {
  activityId: string;
  activityName: string;
  regionName: string;
  municipalityName: string;
  date: string;
  organizerName: string;
}

export const CATALAN_FAIRS: any[] = (fairsData as any[]).map(f => ({
  ...f,
  date: f.iniDate || f.date
}));
