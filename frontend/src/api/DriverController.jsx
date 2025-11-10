import React, { use } from "react";

import axios from "axios";
import { getAuthHeaders } from "./RiderController";

export const API_URL = "http://localhost:8082/api/drivers";

export const registerDriver = async (driver) => {
  return axios.post(`${API_URL}/register`, driver);
};

export const allDriversDetails = async () => {
  return axios.get(`${API_URL}`, getAuthHeaders());
};

export const getCurrentDriverDetails = async () => {
  return axios.get(`${API_URL}/profile`, getAuthHeaders());
};

export const updateDriverProfile = async (updatedData) => {
  console.log("Updating driver profile with data:", updatedData);
  return axios.put(`${API_URL}`, updatedData, getAuthHeaders());
};
