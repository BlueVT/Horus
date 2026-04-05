// src/api/users/profile/updateUser.ts
import axios from "@/api/axios";

export const updateUser = async (data: { name?: string; profilePicture?: File }) => {
  const formData = new FormData();
  if (data.name) formData.append("email", data.name); // You said name = email
  if (data.profilePicture) formData.append("profile_picture", data.profilePicture);

  const accessToken = localStorage.getItem("accessToken");

  const response = await axios.put("/api/users/update/", formData, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};
