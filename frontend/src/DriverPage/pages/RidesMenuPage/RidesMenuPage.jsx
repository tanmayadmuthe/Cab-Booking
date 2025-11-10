import React, { useState, useEffect } from "react";
import {
  acceptRequestRide,
  allRequestedRide,
} from "../../../api/RiderController";
import "./RidesMenuPage.css";
import { useNavigate } from "react-router-dom";
import UserContainer from "../../../common/UserContainer";
import toast, { Toaster } from "react-hot-toast";

const RideCard = ({ ride, onAccept }) => (
  <div className="ride-card">
    <div className="ride-card-header">
      <h3>{ride.riderId}</h3>
      <span className="distance-tag">5Km</span>
    </div>
    <div className="ride-card-body">
      <div>
        <span className="label">Pickup - </span>
        <span className="location-tag">{ride.pickUpLocation}</span>
      </div>
      <div>
        <span className="label">Where To - </span>
        <span className="location-tag">{ride.dropOffLocation}</span>
      </div>
    </div>
    <div className="ride-card-footer">
      <button className="btn-dark" onClick={() => onAccept(ride)}>
        Accept Ride
      </button>
    </div>
  </div>
);

const RidesMenuPage = () => {
  const [rideData, setRideData] = useState([]);
  const navigate = useNavigate();

  const handleSubmit = (ride) => {
    toast.promise(acceptRequestRide(ride), {
      loading: "Accepting ride...",
      success: (response) => {
        if (!response || !response.data) {
          throw new Error("Ride is not accepted or no longer available.");
        }

        console.log(response.data);
        navigate("/driver/startRide", {
          state: { ride: response.data },
        });
        return <b>Ride accepted successfully!</b>;
      },
      error: (err) => {
        console.error("Error accepting ride:", err);
        return <b>{err.message || "Something went wrong."}</b>;
      },
    });
  };

  useEffect(() => {
    const fetchRides = () => {
      allRequestedRide()
        .then((resp) => setRideData(resp.data))
        .catch((error) => console.error("Failed to fetch rides:", error)); // Keep as console.error
    };

    fetchRides(); // initial fetch

    const intervalId = setInterval(fetchRides, 10000); // every 10 seconds

    return () => clearInterval(intervalId); // cleanup on unmount
  }, []);

  return (
    <UserContainer>
      <Toaster position="top-center" />

      <div className="page-container">
        <div className="rides-grid">
          {rideData && rideData.length > 0 ? (
            rideData.map((ride, index) => (
              <RideCard key={index} ride={ride} onAccept={handleSubmit} />
            ))
          ) : (
            <div className="no-rides-message">Wait for rides...</div>
          )}
        </div>
      </div>
    </UserContainer>
  );
};

export default RidesMenuPage;
