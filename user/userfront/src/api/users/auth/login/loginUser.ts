// src/api/auth/login/loginUser.ts
import axios from '@/api/axios';

interface LoginResponse {
  access: string;
  refresh: string;
}

export const loginUser = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  try {
    const response = await axios.post('/api/users/auth/login/', {
      email,
      password,
    });
    return response.data as LoginResponse;
  } catch (error: any) {
    console.error('Login error:', error.response?.data || error.message);
    throw error;
  }
};
