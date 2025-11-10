import React, { useState, useEffect } from "react";
import styles from "./UserHomePage.module.css";
import { useNavigate } from "react-router-dom";
import { register } from "../../api/RiderController";
import UserContainer from "../../common/UserContainer";
import toast, { Toaster } from "react-hot-toast";

const UserHomePage = () => {
  const navigate = useNavigate();
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [rate, setRate] = useState(0);

  const places = [
    { id: 1, name: "IT park", price: 5 },
    { id: 2, name: "Keeranatham", price: 10 },
    { id: 3, name: "Saravanampatti", price: 15 },
    { id: 4, name: "Prozone mall", price: 20 },
    { id: 5, name: "Gandhipuram", price: 25 },
  ];

  const handleRequest = () => {
    if (pickup && drop && pickup !== drop) {
      const newRide = { pickUpLocation: pickup, dropOffLocation: drop, rate };

      toast.promise(register(newRide), {
        loading: "Requesting your ride...",
        success: (resp) => {
          navigate("/user/loading", { state: { ride: resp.data } });
          setPickup("");
          setDrop("");
          return <b>Ride request submitted!</b>;
        },
        error: (err) => {
          console.error("API error:", err);
          return <b>Failed to request ride. Please try again.</b>;
        },
      });
    } else {
      toast.error("Please select valid pickup and drop points.");
    }
  };

  useEffect(() => {
    if (pickup && drop && pickup !== drop) {
      const pickupPlace = places.find((p) => p.name === pickup);
      const dropPlace = places.find((p) => p.name === drop);
      if (pickupPlace && dropPlace) {
        setRate(pickupPlace.price + dropPlace.price);
      }
    }
  }, [pickup, drop]);

  return (
    <UserContainer>
      <Toaster position="top-center" reverseOrder={false} />

      <div className="flex h-screen bg-[#f9f7f1] p-8 flex-col items-center">
        <h1 className="text-2xl font-bold mb-4">Auto Cars</h1>
        <h2 className="text-3xl font-bold mb-8 text-center">
          Need a quick ride?
        </h2>

        <div className={styles.inputSection}>
          <div className={styles.inputGroup}>
            <label>Pickup Point</label>
            <select
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className={styles.fullInput}
            >
              <option value="">Select Pickup</option>
              {places.map((place) => (
                <option key={place.id} value={place.name}>
                  {place.name}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label>Drop Point</label>
            <select
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              className={styles.fullInput}
            >
              <option value="">Select Drop</option>
              {places.map((place) => (
                <option key={place.id} value={place.name}>
                  {place.name}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.fareCard}>
            {pickup && drop && pickup !== drop ? (
              <>
                <h3 className={styles.fareTitle}>Fare Details</h3>
                <p className={styles.fareText}>
                  Rate from <strong>{pickup}</strong> to <strong>{drop}</strong>{" "}
                  is: ₹{rate}
                </p>
              </>
            ) : (
              <p className={styles.fareWarning}>
                Please select different pickup and drop locations.
              </p>
            )}
          </div>

          <div className={styles.buttonGroup}>
            <button onClick={handleRequest} className={styles.requestButton}>
              Request Now
            </button>
          </div>
        </div>

        <p className={styles.consentText}>
          By providing your phone number and clicking 'Request Now,' you consent
          to receive text messages from Auto Cars...
        </p>
      </div>
    </UserContainer>
  );
};

export default UserHomePage;
