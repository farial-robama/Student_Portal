
import axios from "axios";

const API_BASE_URL = "http://localhost:8016/api";

//  Get all programs
export const getAllPrograms = async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/basic/get_all_programs`);
    return res.data;
  } catch (err) {
    console.error("Error fetching programs:", err);
    throw err;
  }
};

//  Student login
export const studentLogin = async (data) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/auth/student_login`, data);
    return res.data;
  } catch (err) {
    console.error("Login error:", err.response?.data || err.message);
    throw err;
  }
};

//  Student registration
export const studentRegister = async (data) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/auth/student_register`, data);
    return res.data;
  } catch (err) {
    console.error("Registration error:", err.response?.data || err.message);
    throw err;
  }
};

//  Get authenticated user
export const getAuthUser = async (token) => {
  try {
    const res = await axios.get(`${API_BASE_URL}/auth/get_auth`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    console.error("Fetch auth user error:", err.response?.data || err.message);
    throw err;
  }
};

//  Get all users (for dashboard)
export const getAllUsers = async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/auth/all_users`);
    return res.data;
  } catch (err) {
    console.error("Fetch all users error:", err.response?.data || err.message);
    throw err;
  }
};
