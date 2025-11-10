import React, { useEffect } from "react";
import "./PaymentWaitingPage.css";
import { useLocation, useNavigate } from "react-router-dom";
import { getPaymentByPaymentId } from "../../../api/PaymentController";
import { ToastContainer, toast } from "react-toastify";

const PaymentWaitingPage = () => {
  const location = useLocation();
  const payment = location.state || {};
  const navigate = useNavigate();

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
    if (!payment.payment?.paymentId) {
      toast.error("No payment information found.");
      navigate(-1);
      return;
    }

    const interval = setInterval(() => {
      console.log("Checking payment status for:", payment.payment.paymentId);
      getPaymentByPaymentId(payment.payment.paymentId)
        .then((resp) => {
          console.log(resp);

          if (resp.data.status === "SUCCESS") {
            clearInterval(interval);
            toast.success("Payment successful!");
            navigate("/driver/popup", {
              state: {
                payment: payment.payment,
              },
            });
          } else if (resp.data.status === "FAILED") {
            clearInterval(interval);
            toast.error("Payment failed. Please try again.");
            navigate(-1);
          }
        })
        .catch((err) => {
          console.error("Error checking payment:", err);
          toast.warn("Network error. Still checking for payment...");
        });
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, [payment.payment, navigate]);

  return (
    <div className="payment-waiting-container">
      <ToastContainer position="top-center" autoClose={3000} theme="light" />
      <div className="spinner"></div>
      <h2>Please wait while we process your payment...</h2>
      <p>This may take a in afew moments. Do not refresh or close the page.</p>
    </div>
  );
};

export default PaymentWaitingPage;
