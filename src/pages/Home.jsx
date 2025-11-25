import React from "react";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Testimonials from "../components/Testimonials";
import JoinUs from "../components/CTASection";
import Data from "../components/Data";
import { useFormData } from "../context/FormDataContext";

const Home = () => {
    const { formData } = useFormData();
  return (
    <>
      <Hero />
      <Features />
      <Testimonials />
      <JoinUs />
      {formData && <Data />}
    </>
  );
};

export default Home;
