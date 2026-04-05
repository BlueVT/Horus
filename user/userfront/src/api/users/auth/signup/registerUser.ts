// src/api/users/auth/signup/registerUser.ts
import axios from "@/api/axios";

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export const registerUser = async (payload: RegisterPayload) => {
  try {
    const response = await axios.post('/api/users/auth/register/', payload);
    return response.data;
  } catch (error: any) {
    console.error("Registration error:", error.response?.data || error.message);
    throw error;
  }
};
