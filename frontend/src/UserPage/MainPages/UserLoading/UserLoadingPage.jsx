import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "../UserLoading/UserLoadingPage.module.css";
import { getRideByrideId } from "../../../api/RiderController";
import toast, { Toaster } from "react-hot-toast";

const statusMessages = [
  "Searching for Driver…",
  "Waiting for Driver Response…",
  "Almost there…",
];

const UserLoadingPage = () => {
  const [statusIdx, setStatusIdx] = useState(0);
  const navigate = useNavigate();
  const { state } = useLocation();

  useEffect(() => {
    console.log("Is loading page");
    console.log(state?.ride);

    if (!state?.ride?.riderId) {
      toast.error("Invalid ride data. Redirecting...");
      navigate("/user/homePage");
      return;
    }

    const messageInterval = setInterval(() => {
      setStatusIdx((prev) => (prev + 1) % statusMessages.length);
    }, 10000);

    const statusInterval = setInterval(async () => {
      try {
        const response = await getRideByrideId(state.ride.riderId);
        console.log(response);

        if (!response.data) {
          console.error("Failed to fetch ride status:", response.status);
          toast.error("Unable to fetch ride status. Redirecting.");
          clearInterval(messageInterval);
          clearInterval(statusInterval);
          navigate("/user/homePage");
          return;
        }

        const data = response.data;
        console.log("Ride status response:", data);

        if (data.status === "ACCEPTED") {
          toast.success("Driver found! Starting your ride.");
          clearInterval(messageInterval);
          clearInterval(statusInterval);
          navigate("/startRide", { state: { ride: data } });
        }
      } catch (err) {
        console.error("Error checking ride status:", err);
        toast.error("Network error. Please try again.");
        clearInterval(messageInterval);
        clearInterval(statusInterval);
        navigate("/user/homePage");
      }
    }, 5000);

    return () => {
      clearInterval(messageInterval);
      clearInterval(statusInterval);
    };
  }, [navigate, state?.ride]);

  return (
    <div className={styles.loadingpage}>
      <Toaster position="top-center" />
      <div className={styles.loadingspinner}></div>
      <h2>{statusMessages[statusIdx]}</h2>

      {state?.ride?.rate && (
        <div className={styles.loadingfare}>
          Estimated Fare:{" "}
          <span className={styles.loadingfarevalue}>₹ {state.ride.rate}</span>
        </div>
      )}
    </div>
  );
};

export default UserLoadingPage;
