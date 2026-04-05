// src/api/reports/addCommentToReport.ts
import axios from "@/api/axios";

interface CommentResponse {
  id: number;
  user_id: number;
  user_email?: string;
  comment: string;
  timestamp: string;
  edited_at: string | null;
}

export const addCommentToReport = async (
  reportId: number,
  comment: string
): Promise<CommentResponse> => {
  const response = await axios.post<CommentResponse>(
    `/api/report/add_comment/${reportId}/`,
    { comment }
  );
  return response.data;
};
