import React, { useState } from "react";
import { Link } from "react-router-dom";
import RiderImage from "../../assets/images/rider-img.png";
import { register } from "../../api/UserController";
import {
  validMob,
  validEmail,
  validName,
  validPassword,
} from "../Components/Regex";
import Header from "../../common/Header";
import UserContainer from "../../common/UserContainer";
import toast, { Toaster } from "react-hot-toast";

const SignUp = () => {
  const [user, setUser] = useState({
    name: "",
    phone: "",
    email: "",
    passwordHash: "",
  });
  const [msg, setMsg] = useState({
    nameMsg: "",
    phoneMsg: "",
    emailMsg: "",
    pwordMsg: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      msg.nameMsg ||
      msg.phoneMsg ||
      msg.emailMsg ||
      (msg.pwordMsg && msg.pwordMsg !== "") // Check if pwordMsg is set
    ) {
      toast.error("Please fix the errors in the form.");
      return;
    }

    if (!user.name || !user.email || !user.phone || !user.passwordHash) {
      toast.error("Please fill out all fields.");
      return;
    }

    toast.promise(register(user), {
      loading: "Creating your account...",
      success: (save) => {
        if (save && save.data === "SavedUser") {
          setUser({ name: "", phone: "", email: "", passwordHash: "" });
          setMsg({
            nameMsg: "",
            phoneMsg: "",
            emailMsg: "",
            pwordMsg: "",
          });
          return <b>User registered successfully!</b>;
        } else {
          throw new Error(save.data.message || "User is already found.");
        }
      },
      error: (err) => {
        console.error("Registration error:", err);
        return <b>{err.message || "Registration failed. Please try again."}</b>;
      },
    });
  };

  const handleChangeName = (e) => {
    const rawValue = e.target.value;
    const textValue = rawValue.replace(/[0-9]/g, "");

    setUser((prev) => ({ ...prev, name: textValue }));
    const msgText =
      textValue === "" || validName.test(textValue)
        ? ""
        : "Name should contain atleast 3 characters";

    setMsg((prev) => ({ ...prev, nameMsg: msgText }));
  };

  const handleChangePhone = (e) => {
    const rawValue = e.target.value;
    const numericValue = rawValue.replace(/[^0-9]/g, "").slice(0, 10);

    setUser((prev) => ({ ...prev, phone: numericValue }));
    const msgText =
      numericValue === "" || validMob.test(numericValue)
        ? ""
        : "Invalid Mobile number";

    setMsg((prev) => ({ ...prev, phoneMsg: msgText }));
  };

  const handleChangeEmail = (e) => {
    const emailValue = e.target.value;
    setUser((prev) => ({ ...prev, email: emailValue }));
    const msgText =
      emailValue === "" || validEmail.test(emailValue) ? "" : "Invalid Email";

    setMsg((prev) => ({ ...prev, emailMsg: msgText }));
  };

  const handleChangePassword = (e) => {
    let pmsg = "";
    const value = e.target.value;
    setUser((prev) => ({ ...prev, passwordHash: value }));

    if (value.length > 0) {
      const hasSLetter = /[a-z]/;
      const hasLLetter = /[A-Z]/;
      const hasNumber = /[0-9]/;
      const hasMinLength = /.{5,}/;

      if (!hasMinLength.test(value)) {
        pmsg = "Password must be at least 5 characters long.";
      } else if (!hasLLetter.test(value)) {
        pmsg = "Password must contain at least one capital letter.";
      } else if (!hasSLetter.test(value)) {
        pmsg = "Password must contain at least one small letter.";
      } else if (!hasNumber.test(value)) {
        pmsg = "Password must contain at least one number.";
      } else {
        pmsg = ""; // Valid
      }
    }

    setMsg((prev) => ({ ...prev, pwordMsg: pmsg }));
  };

  return (
    <UserContainer>
      <Toaster position="top-center" />
      <Header />
      <div className="flex flex-col min-h-[calc(100vh-70px)] justify-center items-center py-4 sm:py-6 bg-gray-50">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col lg:flex-row lg:gap-20 justify-center items-center w-full max-w-6xl mx-auto flex-grow px-4 sm:px-6"
        >
          <div className="flex flex-col gap-5 lg:gap-10 w-full max-w-md order-1 lg:order-1">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl text-center lg:text-left font-medium text-blue-600 mt-10">
              Travel with Trust and Ease
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              <div className="flex flex-col w-full">
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  className="bg-blue-500 p-3 text-white w-full placeholder-gray-200 rounded-lg focus:outline-none focus:ring-4 focus:ring-yellow-300 shadow-md transition duration-200"
                  onChange={handleChangeName}
                  value={user.name}
                  name="name"
                  required
                />
                {msg.nameMsg && (
                  <p className="text-yellow-600 text-xs mt-1 font-semibold">
                    {msg.nameMsg}
                  </p>
                )}
              </div>

              <div className="flex flex-col w-full">
                <input
                  type="tel"
                  placeholder="Enter Mobile Number"
                  className="bg-blue-500 p-3 text-white w-full placeholder-gray-200 rounded-lg focus:outline-none focus:ring-4 focus:ring-yellow-300 shadow-md transition duration-200"
                  onChange={handleChangePhone}
                  value={user.phone}
                  name="phone"
                  maxLength={10}
                  required
                />
                {msg.phoneMsg && (
                  <p className="text-yellow-600 text-xs mt-1 font-semibold">
                    {msg.phoneMsg}
                  </p>
                )}
              </div>

              <div className="flex flex-col w-full">
                <input
                  type="email"
                  placeholder="Enter Email Address"
                  className="bg-blue-500 p-3 text-white w-full placeholder-gray-200 rounded-lg focus:outline-none focus:ring-4 focus:ring-yellow-300 shadow-md transition duration-200"
                  onChange={handleChangeEmail}
                  value={user.email}
                  name="email"
                  required
                />
                {msg.emailMsg && (
                  <p className="text-yellow-600 text-xs mt-1 font-semibold">
                    {msg.emailMsg}
                  </p>
                )}
              </div>

              <div className="flex flex-col w-full">
                <input
                  type="password"
                  placeholder="Set up your password"
                  className="bg-blue-500 p-3 text-white w-full placeholder-gray-200 rounded-lg focus:outline-none focus:ring-4 focus:ring-yellow-300 shadow-md transition duration-200"
                  onChange={handleChangePassword}
                  value={user.passwordHash}
                  name="passwordHash"
                  required
                />
                {msg.pwordMsg && (
                  <p className="text-yellow-600 text-xs mt-1 font-semibold">
                    {msg.pwordMsg}
                  </p>
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-2 w-full justify-start">
              <button
                type="submit"
                className="text-white bg-blue-500 px-2 py-2 cursor-pointer hover:bg-black hover:text-yellow-300 rounded-lg font-bold transition duration-300 w-1/2 sm:w-auto shadow-lg"
              >
                Sign up to Ride
              </button>
              <Link
                to={"/apply"}
                className="sec-btn text-center text-blue-600 border-2 border-blue-600 px-2 py-2 rounded-lg hover:bg-blue-50 transition duration-200 w-1/2 sm:w-auto font-medium shadow-sm"
              >
                Become a Driver ?
              </Link>
            </div>
          </div>

          <div className="w-fit flex justify-center p-2 max-h-[40vh] lg:max-h-[70vh] order-2 lg:order-2">
            <img
              src={RiderImage}
              alt="Rider"
              className="border-4 border-yellow-300 rounded-t-full w-48 h-auto sm:w-64 lg:w-96 shadow-2xl object-contain transition duration-300"
            />
          </div>
        </form>

        <p className="ack text-center text-xs text-gray-500 mt-10 w-full px-4 pt-2">
          "By providing your phone number and clicking 'Sign Up to ride,' you
          consent to receive text messages from Auto Cars..."
        </p>
      </div>
    </UserContainer>
  );
};

export default SignUp;
