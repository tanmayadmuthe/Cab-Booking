import React, { use } from "react";

import axios from "axios";
import { getAuthHeaders } from "./RiderController";
const API_URL = "http://localhost:8082/api/payments";

export function newPayment(paymentDetails) {
  return axios.post(API_URL, paymentDetails, getAuthHeaders());
}

export const getPaymentDetailByRideId = async (rideId) => {
  return await axios.get(`${API_URL}/byrideid/${rideId}`, getAuthHeaders());
};
export const getPaymentDetailByPaymentId = async (paymentId) => {
  return await axios.get(
    `${API_URL}/getPaymentDetails/${paymentId}`,
    getAuthHeaders()
  );
};

export function changePaymentStatus(paymentDetails) {
  return axios.put(API_URL, paymentDetails, getAuthHeaders());
}
export const getPaymentByPaymentId = async (paymentId) => {
  return await axios.get(`${API_URL}/${paymentId}`, getAuthHeaders());
};

export const getRideByPaymentId = async (paymentId) => {
  return await axios.get(`${API_URL}/getRide/${paymentId}`, getAuthHeaders());
};
