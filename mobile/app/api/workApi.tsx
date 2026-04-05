import axios from "axios";
import { getAccessToken } from "./authContext";

const BASE_URL = "https://horus.discovery.cs.vt.edu";

export interface ReportPayload {
  title: string;
  description: string;
  incident_type: string;
  severity: string;
  attachment?: string[];
  category: string;
  location: { x: number; y: number };
  is_anonymous?: boolean;
}

export interface MyReport {
  id: number;
  title: string;
  submitted_at: string;
  status: "Pending" | "In Progress" | "Resolved";
}

interface MyReportsResponse {
  reports: MyReport[];
}

export interface Location {
  x: number;
  y: number;
  description: string;
}

export interface ReportComment {
  id: number;
  user_id: number;
  comment: string;
  timestamp: string;
  edited_at: string | null;
}

export interface ReportDetail {
  id: number;
  title: string;
  description: string;
  incident_type: string;
  severity: string;
  location: Location | null;
  status: string;
  is_anonymous: boolean;
  submitted_at: string;
  updated_at: string;
  comments: ReportComment[];
  credibility_score: number;
  serious_score: number;
  votes: {
    upvotes: number;
    downvotes: number;
  };
  reporter: string;
  handler: string | null;
  attachment: string | null;
}

export async function submitReport(reportData: ReportPayload): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  const formData = new FormData();

  formData.append('title', reportData.title);
  formData.append('description', reportData.description);
  formData.append('incident_type', reportData.incident_type);
  formData.append('severity', reportData.severity);
  formData.append('category', reportData.category);
  formData.append('location', JSON.stringify({ x: reportData.location.x, y: reportData.location.y }));
  
  if (reportData.is_anonymous !== undefined) {
    formData.append('is_anonymous', reportData.is_anonymous.toString());
  }

  if (reportData.attachment && reportData.attachment.length > 0) {
    reportData.attachment.forEach((fileUri) => {
      const file = {
        uri: fileUri,
        type: 'image/jpeg', // Update later to modify the type according to your file type
        name: fileUri.split('/').pop(), // Get the file name from the URI
      };
      // formData.append('attachment[]', file as any); // Use to append multiple files, if needed.
      formData.append('attachment', file as any);
    });
  }

  try {
    const response = await axios.post(`${BASE_URL}/api/report/submit/`, formData, {
      headers: {
        Authorization: `Bearer ${access}`,
        'Content-Type': 'multipart/form-data', // Important for file upload
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Submission error:", error.response?.data || error.message);
    throw error.response?.data || { error: "Unknown error occurred." };
  }
}

export async function fetchMyReports(): Promise<MyReport[]> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  const response = await axios.get<MyReportsResponse>(`${BASE_URL}/api/report/my_reports/`, {
    headers: { Authorization: `Bearer ${access}` },
  });
  return response.data.reports;
}

export async function fetchReviewReports(status: string = "pending"): Promise<any[]> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  try {
    const response = await axios.get<{ reports: any[] }>(`${BASE_URL}/api/report/review_reports/`, {
      headers: { Authorization: `Bearer ${access}` },
      params: { status },
    });
    return response.data.reports;
  } catch (error: any) {
    console.error("Error fetching review reports:", error.response?.data || error.message);
    throw error.response?.data || { error: "Unknown error occurred while fetching review reports." };
  }
}

export async function updateReportStatus(
  reportId: number,
  newStatus: "in_review" | "resolved" | "rejected"
): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  try {
    const response = await axios.post(
      `${BASE_URL}/api/report/update_report_status/${reportId}/`,
      { status: newStatus },
      {
        headers: {
          Authorization: `Bearer ${access}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.error("Error updating report status:", error.response?.data || error.message);
    throw error.response?.data || { error: "Unknown error occurred while updating report status." };
  }
}

export async function fetchReportDetail(reportId: number): Promise<ReportDetail> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  try {
    const response = await axios.get<ReportDetail>(`${BASE_URL}/api/report/report_detail/${reportId}/`, {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Error fetching report detail:", error.response?.data || error.message);
    throw error.response?.data || { error: "Unknown error occurred while fetching report detail." };
  }
}

export async function addComment(reportId: number, comment: string): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  try {
    const response = await axios.post(`${BASE_URL}/api/report/add_comment/${reportId}/`, 
      { comment }, 
      {
        headers: {
          Authorization: `Bearer ${access}`,
          'Content-Type': 'application/json',
        }
      }
    );
    return response.data;
  } catch (error: any) {
    console.error("Error adding comment:", error.response?.data || error.message);
    throw error.response?.data || { error: "Unknown error occurred while adding comment." };
  }
}

export async function updateReportScores(
  reportId: number,
  credScore: number,
  seriousScore: number
): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  try {
    const response = await axios.post(
      `${BASE_URL}/api/report/update_report_scores/${reportId}/`,
      { credibility_score: credScore, serious_score: seriousScore },
      {
        headers: {
          Authorization: `Bearer ${access}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.error(
      "Error updating report scores:",
      error.response?.data || error.message
    );
    throw error.response?.data || {
      error: "Unknown error occurred while updating report scores.",
    };
  }
}

export async function voteOnReport(reportId: number, voteType: "upvote" | "downvote"): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  try {
    const response = await axios.post(
      `${BASE_URL}/api/report/vote_report/${reportId}/`, 
      { vote_type: voteType },
      {
        headers: {
          Authorization: `Bearer ${access}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.error("Vote submission error:", error.response?.data || error.message);
    throw error.response?.data || { error: "Unknown error occurred." };
  }
}

export async function editOrRemoveComment(
  reportId: number,
  commentId: number,
  action: "edit" | "remove",
  newComment?: string
): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }
  
  // Build payload based on action. The "edit" action requires the new comment text.
  const payload: any = { comment_id: commentId, action };

  if (action === "edit") {
    // Ensure new comment text is provided when editing.
    if (!newComment) {
      throw new Error("New comment text must be provided for editing.");
    }
    payload.comment = newComment;
  }

  try {
    const response = await axios.post(
      `${BASE_URL}/api/report/edit_or_remove_comment/${reportId}/`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${access}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.error(
      "Error editing/removing comment:",
      error.response?.data || error.message
    );
    throw error.response?.data || {
      error: "Unknown error occurred while editing/removing the comment.",
    };
  }
}

export async function fetchPendingReportLocations(): Promise<any[]> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  try {
    const response = await axios.get<{ pending_locations: any[] }>(
      `${BASE_URL}/api/report/api/pending-locations/`,
      {
        headers: {
          Authorization: `Bearer ${access}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data.pending_locations;
  } catch (error: any) {
    console.error(
      "Error fetching pending report locations:",
      error.response?.data || error.message
    );
    throw error.response?.data || { error: "Unknown error occurred while fetching pending report locations." };
  }
}

export async function fetchReports(): Promise<any> {
  const response = await axios.get(`${BASE_URL}/api/report/incidents_in_review/`);
  return response.data;
}

export async function fetchIncidentReports(): Promise<any[]> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  try {
    const response = await axios.get<{ incidents: any[] }>(
      `${BASE_URL}/api/report/incident-feed/`,
      {
        headers: {
          Authorization: `Bearer ${access}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data.incidents;
  } catch (error: any) {
    console.error(
      "Error fetching incident reports:",
      error.response?.data || error.message
    );
    throw error.response?.data || { error: "Unknown error occurred while fetching incident reports." };
  }
}

export async function fetchIncidentTypeDistribution(): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  const response = await axios.get(`${BASE_URL}/api/analysis/incident_type_distribution/`,
    {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
}

export async function fetchSeverityDistribution(): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }
  const response = await axios.get(
    `${BASE_URL}/api/analysis/severity_distribution/`,
    {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
}

export async function fetchStatusDistribution(): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }
  const response = await axios.get(
    `${BASE_URL}/api/analysis/status_distribution/`,
    {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
}

export async function fetchScoreAverages(): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }
  const response = await axios.get(
    `${BASE_URL}/api/analysis/score_averages/`,
    {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
}

export async function fetchTaskCompletionRate(): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }
  const response = await axios.get(
    `${BASE_URL}/api/analysis/task_completion_rate/`,
    {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
}

export async function fetchTopIncidentTypes(): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }
  const response = await axios.get(
    `${BASE_URL}/api/analysis/top_incident_types/`,
    {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
}

export async function fetchHandlerPerformance(): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }
  const response = await axios.get(
    `${BASE_URL}/api/analysis/handler_performance/`,
    {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
}

export async function fetchAssignmentLoad(): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }
  const response = await axios.get(
    `${BASE_URL}/api/analysis/assignment_load/`,
    {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
}
export async function autoCompleteReport(fileUri: string): Promise<any> {
  const access = await getAccessToken();
  if (!access) {
    throw new Error("No access token available");
  }

  const file = {
    uri: fileUri,
    type: 'image/jpeg',
    name: fileUri.split('/').pop() || 'upload.jpg',
  };

  const formData = new FormData();
  formData.append('image', file as any);

  try {
    const response = await axios.post(`${BASE_URL}/api/ai/ai/auto-complete/`, formData, {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Error auto completing report:", error.response?.data || error.message);
    throw error.response?.data || { error: "Unknown error occurred while processing the file." };
  }
}

export default {
  submitReport,
  fetchMyReports,
  fetchReviewReports,
  updateReportStatus,
  fetchReportDetail,
  addComment,
  updateReportScores,
  voteOnReport,
  editOrRemoveComment,
  fetchPendingReportLocations,
  fetchReports,
  fetchIncidentReports,
  fetchIncidentTypeDistribution,
  fetchSeverityDistribution,
  fetchStatusDistribution,
  fetchScoreAverages,
  fetchTaskCompletionRate,
  fetchTopIncidentTypes,
  fetchHandlerPerformance,
  fetchAssignmentLoad,
  autoCompleteReport
};
