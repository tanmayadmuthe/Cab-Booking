import React, { useState, useEffect } from "react";
import { allUserDetails, deleteUserById } from "../api/UserController";
import styles from "./adminDashboard.module.css";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";

const DriverDetails = () => {
  const [users, setUsers] = useState([]);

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
    const fetchUsers = allUserDetails()
      .then((res) => {
        const filteredUsers = res.data.filter((user) => user.role === "DRIVER");
        setUsers(filteredUsers);
        console.log(res.data);
        return "Drivers loaded successfully!";
      })
      .catch((err) => {
        console.error("Failed to fetch drivers:", err);
        throw new Error("Failed to fetch drivers.");
      });

    toast.promise(fetchUsers, {
      pending: "Loading drivers...",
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

  const handleDeleteUser = (userId) => {
    console.log("Delete User:", userId);

    const deletePromise = deleteUserById(userId).then((res) => {
      if (res.status === 200 || res.status === 204) {
        setUsers((prevUsers) =>
          prevUsers.filter((user) => user.userId !== userId)
        );
        return `Driver ${userId} deleted successfully!`;
      } else {
        throw new Error(`Failed to delete driver ${userId}.`);
      }
    });

    toast.promise(deletePromise, {
      pending: `Deleting driver ${userId}...`,
      success: {
        render({ data }) {
          return data;
        },
      },
      error: {
        render({ data }) {
          return data.message || "An error occurred while deleting the driver.";
        },
      },
    });
  };

  const handleEditUser = (user) => {
    console.log("Edit User:", user);
    toast.info(`Editing user ${user.name}! (simulated)`);
  };

  return (
    <div>
      <ToastContainer position="top-right" autoClose={3000} theme="light" />
      <h2>Driver Details</h2>
      {users.length > 0 ? (
        <div className={styles.profileCardContainer}>
          {users.map((user) => {
            const userImageUrl = `https://picsum.photos/seed/${user.userId}/90/90`;

            return (
              <div key={user.userId} className={styles.profileCard}>
                <img
                  src={userImageUrl}
                  alt={`${user.name}'s profile`}
                  className={styles.profileImage}
                />
                <h3 className={styles.profileName}>{user.name}</h3>
                <p className={styles.profileDetail}>{user.email}</p>
                <p className={styles.profileDetail}>
                  <strong>ID:</strong> {user.userId}
                </p>
                <div className={styles.profileButtons}>
                  <button
                    className={`${styles.profileButton} ${styles.delete}`}
                    onClick={() => handleDeleteUser(user.userId)}
                    aria-label={`Delete user ${user.name}`}
                  >
                    <FiTrash2 /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p>Loading drivers...</p>
      )}
    </div>
  );
};

export default DriverDetails;
