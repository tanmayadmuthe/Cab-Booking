import React, { use } from "react";

import axios from "axios";
import { getAuthHeaders } from "./RiderController";
const API_URL = "http://localhost:8082/api/ratings";

export const rideRating = (ride, payload) => {
  return axios.post(`${API_URL}/${ride.riderId}`, payload, getAuthHeaders());
};
