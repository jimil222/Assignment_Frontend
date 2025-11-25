import React from "react";
import Heart from "../assets/Heart.svg"
const SuccessModal = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-xl p-8 text-center">

        <div className="text-5xl mb-4 flex justify-center   ">
            <img src={Heart} alt="" />
        </div>

        <h2 className="roboto font-semibold text-[22px]">
          Thank you for connect with us.
        </h2>

        <p className="roboto text-[#424242] font-normal mt-2 text-[15px]">
          Our team will contacting with you soon
        </p>

        <button
          className="cursor-pointer mt-8 bg-[#FF3E54] text-white w-full py-3 rounded-md font-semibold hover:bg-[#ff2642] transition"
          onClick={onClose}
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
