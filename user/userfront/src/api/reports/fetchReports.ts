// src/api/reports/fetchReports.ts
import axios from '@/api/axios';



export const fetchReports = async (): Promise<unknown> => {
  const response = await axios.get('/api/report/incidents_in_review/');
  return response.data;
};
