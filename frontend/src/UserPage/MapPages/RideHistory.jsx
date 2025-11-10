import React, { useEffect, useContext, useState } from "react";
import Header from "../../common/Header";

import {
  getAllRidesByUserId,
  getAllRidesByDriverId,
} from "../../api/RiderController";
import UserContainer from "../../common/UserContainer";

export default function RideHistory() {
  const [ridesList, setRidesList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const role = sessionStorage.getItem("role");

  useEffect(() => {
    setIsLoading(true);
    const fetchRides = async () => {
      const resp =
        role === "USER"
          ? await getAllRidesByUserId()
          : await getAllRidesByDriverId();

      console.log(resp.data);
      if (resp.data) setRidesList([...resp.data]);
      setIsLoading(false);
    };
    fetchRides();
  }, []);

  return (
    <UserContainer>
      <Header msgBody={"Ride History"} />
      <div className="flex flex-wrap lg:px-[200px] gap-8 justify-around pt-8">
        {isLoading ? (
          <h2 className="text-4xl text-neutral-400 mb-[40vh]">Loading...</h2>
        ) : ridesList.length === 0 ? (
          <div className="py-20">
          <h2 className="text-6xl">No Rides Found</h2>
          </div>
        ) : (
          ridesList.map((ride) => (
            <div
              className="lg:w-[calc(50%_-_16px)] lg:my-4 w-[90%]"
              key={ride.riderId}
            >
              <div className="bg-amber-400 py-8 px-4 rounded-sm">
                <p className="mb-4 flex">
                  <svg
                    className="w-6 mr-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                  >
                    <path d="M286.7 96.1C291.7 113 282.1 130.9 265.2 135.9C185.9 159.5 128.1 233 128.1 320C128.1 426 214.1 512 320.1 512C426.1 512 512.1 426 512.1 320C512.1 233.1 454.3 159.6 375 135.9C358.1 130.9 348.4 113 353.5 96.1C358.6 79.2 376.4 69.5 393.3 74.6C498.9 106.1 576 204 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320C64 204 141.1 106.1 246.9 74.6C263.8 69.6 281.7 79.2 286.7 96.1z" />
                  </svg>
                  {ride.pickUpLocation}
                </p>
                <p className="mb-4 flex">
                  <svg
                    className="w-6 mr-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                  >
                    <path d="M320 64C214 64 128 148.4 128 252.6C128 371.9 248.2 514.9 298.4 569.4C310.2 582.2 329.8 582.2 341.6 569.4C391.8 514.9 512 371.9 512 252.6C512 148.4 426 64 320 64z" />
                  </svg>
                  {ride.dropOffLocation}
                </p>
                <p className="mb-4 text-xs font-bold">
                  Ride ID: {ride.riderId}
                </p>
                <div className="flex justify-around bg-amber-100 px-2 w-full rounded-sm py-8 flex-col md:flex-row">
                  <div className="flex md:block">
                    <p className="text-neutral-600 text-sm mb-2 md:text-center">
                      Status
                    </p>
                    <p
                      className={`font-bold rounded-full py-1 px-3 mb-4 md:mb-0 ${
                        ride.status === "PENDING"
                          ? "bg-emerald-400"
                          : "bg-amber-200"
                      }`}
                    >
                      {ride.status === "SUCCESS"
                        ? "Completed"
                        : ride.status === "PENDING"
                        ? "On Going"
                        : "Cancelled"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <p className="text-neutral-500 mt-8 pb-8 px-2 lg:px-16 text-xs">
        Please patiently wait for the driver to arrive.
      </p>
    </UserContainer>
  );
}
