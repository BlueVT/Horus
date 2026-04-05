import axios from "@/api/axios";

export interface MyReport {
  id: number;
  title: string;
  submitted_at: string;
  status: "Pending" | "In Progress" | "Resolved";
}

interface MyReportsResponse {
  reports: MyReport[];
}

export const fetchMyReports = async (): Promise<MyReport[]> => {
  const response = await axios.get<MyReportsResponse>("/api/report/my_reports/");
  return response.data.reports;
};
