// src/api/users/profile/getUserProfile.ts
import axios from "@/api/axios";

export interface UserProfile {
  email: string;
  profile_picture: string | null;
  role?: string;
}

export const getUserProfile = async (): Promise<UserProfile> => {
  try {
    const response = await axios.get<UserProfile>("/api/users/profile/", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Profile fetch error:", error.response?.data || error.message);
    throw error;
  }
};
