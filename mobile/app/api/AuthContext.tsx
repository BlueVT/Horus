import axios from "axios";
import * as SecureStore from "expo-secure-store";

const BASE_URL = "https://horus.discovery.cs.vt.edu";

const ACCESS_TOKEN_KEY = "accessData";
const REFRESH_TOKEN_KEY = "refreshData";

let loggedIn = false;

export function isLoggedIn(): boolean {
  return loggedIn;
}

export interface LoginResponse {
  access: string;
  refresh: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  name: string;
}

export async function getAccessToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  } catch (error) {
    console.error("Error retrieving access token:", error);
    return null;
  }
}

export async function getRefreshToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
  } catch (error) {
    console.error("Error retrieving refresh token:", error);
    return null;
  }
}

export async function login(email: string, password: string): Promise<void> {
  try {
    const response = await axios.post(
      `${BASE_URL}/api/users/auth/login/`,
      { email, password }
    );
    if (response.status !== 200) throw new Error("Login failed");

    const { access, refresh }: LoginResponse = response.data;

    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, access);
    await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refresh);

    loggedIn = true;
  } catch (error: any) {
    console.error("Login error:", error.response?.data || error.message);
    throw error;
  }
}

export async function register(payload: RegisterPayload): Promise<void> {
  try {
    const response = await axios.post(
      `${BASE_URL}/api/users/auth/register/`,
      payload
    );
    if (response.status !== 201) throw new Error("Registration failed");
  } catch (error: any) {
    console.error("Registration error:", error.response?.data || error.message);
    throw error;
  }
}

export async function logout(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
    loggedIn = false;
  } catch (error) {
    console.error("Logout error:", error);
    throw error;
  }
}

export async function getProfile(): Promise<any> {
  try {
    const accessToken = await getAccessToken();
    if (!accessToken) throw new Error("No access token available");

    const response = await axios.get(`${BASE_URL}/api/users/profile/`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (response.status !== 200) throw new Error("Failed to fetch user profile");
    return response.data;
  } catch (error: any) {
    console.error("Profile fetch error:", error.response?.data || error.message);
    throw error;
  }
}

export async function changePassword(old_password: string, new_password: string): Promise<any> {
  try {
    const accessToken = await getAccessToken();
    if (!accessToken) {
      throw new Error("No access token available");
    }
    const response = await axios.put(
      `${BASE_URL}/api/users/change-password/`,
      { old_password, new_password },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.error("Change password error:", error.response?.data || error.message);
    throw error;
  }
}

export async function deleteUser(): Promise<any> {
  try {
    const accessToken = await getAccessToken();
    if (!accessToken) {
      throw new Error("No access token available");
    }
    const response = await axios.delete(`${BASE_URL}/api/users/delete/`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Delete user error:", error.response?.data || error.message);
    throw error;
  }
}

export async function updateUser(data: { name?: string; profilePicture?: any }): Promise<any> {
  try {
    const formData = new FormData();
    const accessToken = await getAccessToken();

    if (data.name) formData.append("name", data.name.split('@')[0]);
    if (data.name) formData.append("email", data.name);
    if (data.profilePicture) formData.append("profile_picture", data.profilePicture);
    if (!accessToken) throw new Error("No access token available");
    
    const response = await axios.put(`${BASE_URL}/api/users/update/`, formData, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "multipart/form-data",
      },
    });

    if (response.status !== 200) throw new Error("Update failed");

    return response.data;
  } catch (error: any) {
    console.error("Update user error:", error.response?.data || error.message);
    throw error;
  }
}

export default {
  login,
  register,
  logout,
  getAccessToken,
  getRefreshToken,
  getProfile,
  updateUser,
  changePassword,
  deleteUser,
  isLoggedIn,
};
