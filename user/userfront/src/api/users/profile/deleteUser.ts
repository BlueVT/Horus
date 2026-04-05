// src/api/users/profile/deleteUser.ts
import axios from "@/api/axios";

export const deleteUser = async () => {
  const access = localStorage.getItem("accessToken");

  return axios.delete("/api/users/delete/", {
    headers: {
      Authorization: `Bearer ${access}`,
    },
  });
};
