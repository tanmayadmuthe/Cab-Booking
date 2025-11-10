import React, { useState, useEffect } from "react";
// Import the new delete function and allRide
import { allRide, deleteRideById } from "../api/RiderController";
import styles from "./adminDashboard.module.css";
import { FiMapPin, FiEye, FiTrash2 } from "react-icons/fi";
// Import toastify
import { ToastContainer, toast } from "react-toastify";

const RIDE_FILTERS = ["all", "cancelled", "success"];

const RideHistory = () => {
  const [rides, setRides] = useState([]);
  const [rideFilter, setRideFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  // Add useEffect to load react-toastify CSS
  useEffect(() => {
    const linkId = "react-toastify-css";
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/react-toastify/9.1.3/ReactToastify.min.css";
      link.rel = "stylesheet";
      link.type = "text/css";
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    setIsLoading(true);
    const fetchPromise = allRide()
      .then((res) => {
        if (Array.isArray(res.data)) {
          setRides(res.data);
          return "Rides loaded successfully!";
        } else {
          console.error("API did not return an array:", res.data);
          setRides([]);
          throw new Error("API did not return valid ride data.");
        }
      })
      .finally(() => {
        setIsLoading(false);
      });

    toast.promise(fetchPromise, {
      pending: "Loading ride history...",
      success: {
        render({ data }) {
          return data;
        },
      },
      error: {
        render({ data }) {
          return data.message;
        },
      },
    });
  }, []);

  const filteredRides = rides.filter((ride) => {
    if (rideFilter === "all") return true;
    return (
      ride.status && ride.status.toLowerCase() === rideFilter.toLowerCase()
    );
  });

  const handleViewRide = (ride) => {
    console.log("View Ride:", ride);
    // Replaced alert with toast
    toast.info(`Viewing details for Ride ${ride.riderId}`);
  };

  const handleDeleteRide = (rideId) => {
    console.log("Delete Ride:", rideId);

    // Use toast.promise to handle the async delete
    const deletePromise = deleteRideById(rideId).then((res) => {
      // Check for successful HTTP status
      if (res.status === 200 || res.status === 204) {
        // Update state *after* successful deletion
        setRides((prevRides) => prevRides.filter((r) => r.riderId !== rideId));
        return `Ride ${rideId} deleted successfully!`;
      } else {
        throw new Error("Failed to delete the ride.");
      }
    });

    toast.promise(deletePromise, {
      pending: `Deleting ride ${rideId}...`,
      success: {
        render({ data }) {
          return data;
        },
      },
      error: {
        render({ data }) {
          return data.message || "An error occurred while deleting.";
        },
      },
    });
  };

  return (
    <div>
      {/* Add ToastContainer */}
      <ToastContainer position="top-right" autoClose={3000} theme="light" />
      <h2>Ride History</h2>

      <div className={styles.rideFilterButtons}>
        {RIDE_FILTERS.map((filter) => (
          <button
            key={filter}
            className={rideFilter === filter ? styles.active : ""}
            onClick={() => setRideFilter(filter)}
            aria-label={`Filter by ${filter}`}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>

      {isLoading ? (
        <p>Loading rides...</p>
      ) : filteredRides.length > 0 ? (
        <div className={styles.profileCardContainer}>
          {filteredRides.map((ride) => (
            <div key={ride.riderId} className={styles.profileCard}>
              <div
                className={styles.profileImage}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "40px",
                  backgroundColor: "#e6f2ff",
                  color: "#007bff",
                }}
              >
                <FiMapPin />
              </div>

              <h3 className={styles.profileName}>Ride {ride.riderId}</h3>

              <p className={styles.profileDetail}>
                <strong>From:</strong> {ride.pickUpLocation}
              </p>
              <p className={styles.profileDetail}>
                <strong>To:</strong> {ride.dropOffLocation}
              </p>
              <p className={styles.profileDetail}>
                <strong>Status:</strong> {ride.status}
              </p>

              <div className={styles.profileButtons}>
                <button
                  className={`${styles.profileButton} ${styles.delete}`}
                  onClick={() => handleDeleteRide(ride.riderId)}
                  aria-label={`Delete ride ${ride.riderId}`}
                >
                  <FiTrash2 /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>No rides found for selected filter.</p>
      )}
    </div>
  );
};

export default RideHistory;
