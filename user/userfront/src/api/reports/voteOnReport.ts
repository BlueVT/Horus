// src/api/reports/voteOnReport.ts
import axios from "@/api/axios";

interface VoteResponse {
  upvotes: number;
  downvotes: number;
}

export const voteOnReport = async (
  reportId: number,
  voteType: "upvote" | "downvote"
): Promise<VoteResponse> => {
  const access = localStorage.getItem("accessToken");

  const response = await axios.post<VoteResponse>(
    `/api/report/vote_report/${reportId}/`,
    { vote_type: voteType },
    {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};
