import axios from "axios";

export const API_URL = "http://localhost:8082/api/rides";

export const getAuthHeaders = () => {
  const token = sessionStorage.getItem("token");
  console.log(token);
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const register = async (ride) => {
  return axios.post(`${API_URL}/register`, ride, getAuthHeaders());
};
export const allRide = async () => {
  return axios.get(`${API_URL}`, getAuthHeaders());
  console.log("fetching all rides");
  return axios.get(`${API_URL}`, getAuthHeaders());
};

export const allRequestedRide = async () => {
  console.log("fetching the user ride", getAuthHeaders().headers);

  try {
    const result = await axios.get(
      `${API_URL}/byStatus/PENDING`,
      getAuthHeaders()
    );
    console.log(result);
    return result;
  } catch (error) {
    console.error("Error fetching rides:", error);
    throw error;
  }
};

export const getAllRidesByUserId = () => {
  return axios.get(`${API_URL}/user`, getAuthHeaders());
};

export const getAllRidesByDriverId = () => {
  return axios.get(`${API_URL}/driver`, getAuthHeaders());
};

export const acceptRequestRide = async (ride) => {
  console.log(ride);

  return axios.put(`${API_URL}/accept`, ride, getAuthHeaders());
};

export const getUserByrideId = async (rideId) => {
  console.log("fetching user by rider id " + rideId);
  return await axios.get(
    `${API_URL}/userByRiderId/${rideId}`,
    getAuthHeaders()
  );
};

export const getRideByrideId = async (rideId) => {
  console.log("fetching ride by rider id " + rideId);
  return await axios.get(`${API_URL}/${rideId}`, getAuthHeaders());
};

export const getDriverByrideId = async (rideId) => {
  console.log("fetching driver by rider id " + rideId);
  return await axios.get(
    `${API_URL}/driverByRiderId/${rideId}`,
    getAuthHeaders()
  );
};

export const changeRideStatus = async (ride, status) => {
  console.log(getAuthHeaders());

  return axios.put(`${API_URL}/byStatus/${status}`, ride, getAuthHeaders());
};

export const deleteRideById = async (rideId) => {
  // Assuming your API_URL is defined in this file
  return axios.delete(`${API_URL}/${rideId}`, getAuthHeaders());
};
