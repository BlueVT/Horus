import axios from "@/api/axios";

export const logoutUser = async () => {
  const refreshToken = localStorage.getItem("refreshToken");

  return axios.post("/api/users/logout/", {
    refresh_token: refreshToken, // ✅ must match the Django view
  });
};
