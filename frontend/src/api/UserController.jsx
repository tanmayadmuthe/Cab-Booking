import React, { use } from "react";

import axios from "axios";
import { getAuthHeaders } from "./RiderController";
export const API_URL = "http://localhost:8082/api/users";

export const register = async (user) => {
  alert(user.name);
  return axios.post(`${API_URL}/register`, user);
};

export const allUserDetails = async () => {
  return axios.get(`${API_URL}`, getAuthHeaders());
};

export const getCurrentUser = () => {
  return axios.get(`${API_URL}/current`, getAuthHeaders());
};
export const updateUser = async (user) => {
  if (user.passwordHash) user.passwordHash.trim();
  if (user.passwordHash == "") delete user.passwordHash;
  try {
    const resp = await axios.put(`${API_URL}`, user, getAuthHeaders());
    return resp;
  } catch (e) {
    e.response ? alert(e.response.data.message) : alert(e.message);
    return e;
  }
};

export const deleteUserById = async (userId) => {
  return axios.delete(`${API_URL}/${userId}`, getAuthHeaders());
};
