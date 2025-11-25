import React, { useState } from "react";
import close from "../assets/close.svg";
import { useFormData } from "../context/FormDataContext";
import SuccessModal from "./SuccessModal";

const GetStartedModal = ({ open, onClose }) => {
  const { addFormData } = useFormData();
  const [showSuccess, setShowSuccess] = useState(false);

  const [details, setDetails] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    gender: "",
    email: "",
    terms: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email);
    const phoneValid = /^[0-9]{10}$/.test(details.phone);

    if (!emailValid) return alert("Please enter a valid email address");
    if (!phoneValid) return alert("Please enter a valid 10-digit phone number");

    addFormData({
      ...details,
      timestamp: new Date().toISOString(),
    });

    onClose();
    setTimeout(() => {
      setShowSuccess(true);
    }, 100);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    setDetails({
      firstName: "",
      lastName: "",
      phone: "",
      gender: "",
      email: "",
      terms: false,
    });
  };

  if (!open || showSuccess) {
    return showSuccess ? (
      <SuccessModal open={showSuccess} onClose={handleSuccessClose} />
    ) : null;
  }

  return (
    <>
      <div className="fixed inset-0 bg-[#3C3C3C]/40 backdrop-blur-sm flex justify-center items-center z-50 px-4">
        <div
          className="
            bg-white 
            md:w-[579px] md:h-[673px]
            w-full max-w-md
            rounded-xl shadow-xl p-6 sm:p-8 relative
            max-h-[90vh] overflow-y-hidden
          "
        >
          <button
            className="absolute right-6 top-6 md:right-10 md:top-10 cursor-pointer"
            onClick={onClose}
          >
            <img src={close} alt="close" className="w-4 h-4" />
          </button>

          <h2 className="roboto font-bold text-[22px] md:text-[24px] text-black">
            Get Started Today!
          </h2>

          <p className="roboto text-[14px] md:text-[16px] text-[#424242] mt-2">
            Fill in your details and take control of your tasks.
          </p>

          <div className="mt-6 md:mt-8 flex flex-col gap-6">

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="font-medium text-[14px] md:text-[16px] p-1">First Name</label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  value={details.firstName}
                  onChange={(e) =>
                    setDetails({ ...details, firstName: e.target.value })
                  }
                  className="w-full mt-2 p-3 rounded-sm bg-[#FFDEE2] placeholder:text-[#424242CC]"
                />
              </div>

              <div className="flex-1">
                <label className="font-medium text-[14px] md:text-[16px] p-1">Last Name</label>
                <input
                  type="text"
                  placeholder="Enter your last name"
                  value={details.lastName}
                  onChange={(e) =>
                    setDetails({ ...details, lastName: e.target.value })
                  }
                  className="w-full mt-2 p-3 rounded-sm bg-[#FFDEE2] placeholder:text-[#424242CC]"
                />
              </div>
            </div>

            <div>
              <label className="font-medium text-[14px] md:text-[16px] p-1">Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={details.phone}
                onChange={(e) =>
                  setDetails({ ...details, phone: e.target.value })
                }
                className="w-full mt-2 p-3 rounded-sm bg-[#FFDEE2] placeholder:text-[#424242CC]"
              />
            </div>

            <div>
              <label className="font-semibold text-[14px]">Gender</label>
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <label className="flex items-center gap-2 bg-[#FFDEE2] px-4 py-2 rounded-sm">
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={details.gender === "Male"}
                    onChange={() => setDetails({ ...details, gender: "Male" })}
                    className="accent-[#FF3E54] cursor-pointer"
                  />
                  <span>Male</span>
                </label>

                <label className="flex items-center gap-2 bg-[#FFDEE2] px-4 py-2 rounded-sm">
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={details.gender === "Female"}
                    onChange={() => setDetails({ ...details, gender: "Female" })}
                    className="accent-[#FF3E54] cursor-pointer"
                  />
                  <span>Female</span>
                </label>
              </div>
            </div>

            <div>
              <label className="font-semibold text-[14px]">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email address"
                value={details.email}
                onChange={(e) =>
                  setDetails({ ...details, email: e.target.value })
                }
                className="w-full mt-2 p-3 rounded-sm bg-[#FFDEE2]"
              />
            </div>

            <label className="flex items-center gap-2 mt-2 text-[12px] md:text-[13px]">
              <input
                type="checkbox"
                checked={details.terms}
                onChange={(e) =>
                  setDetails({ ...details, terms: e.target.checked })
                }
                className="accent-[#FF3E54] cursor-pointer"
              />
              <span>
                I agree to the{" "}
                <span className="text-[#FF3E54]">terms and conditions</span>
              </span>
            </label>

            <button
              onClick={handleSubmit}
              className="cursor-pointer bg-[#FF3E54] text-white w-full py-3 rounded-md font-semibold hover:bg-[#ff2642] transition"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default GetStartedModal;
