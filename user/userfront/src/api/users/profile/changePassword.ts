// src/api/users/profile/changePassword.ts
import axios from "@/api/axios";

export const changePassword = async (old_password: string, new_password: string) => {
  const access = localStorage.getItem("accessToken");

  return axios.put(
    "/api/users/change-password/",
    { old_password, new_password },
    {
      headers: {
        Authorization: `Bearer ${access}`,
      },
    }
  );
};
