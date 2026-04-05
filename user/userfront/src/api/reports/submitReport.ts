import axios from "@/api/axios";

export const submitReport = async (formData: FormData) => {
  const access = localStorage.getItem("accessToken");

  try {
    const response = await axios.post("/api/report/submit/", formData, {
      headers: {
        Authorization: `Bearer ${access}`,
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error: any) {
    console.error("Submission error:", error.response?.data || error.message);
    throw error.response?.data || { error: "Unknown error occurred." };
  }
};
