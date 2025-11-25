import React from "react";
import logo from "../assets/logo.svg"
import facebookIcon from "../assets/facebookIcon.svg"
import instagramIcon from "../assets/instagramIcon.svg"
import linkedinIcon from "../assets/linkedinIcon.svg"
import xIcon from "../assets/xIcon.svg"
import ytIcon from "../assets/ytIcon.svg"

const Footer = () => {
    
    const usefulLinks = [
        "Home Page",
        "About Us",
        "Contact Us",
        "Blog Posts",
        "FAQs",
    ];

    const resources = [
        "Help Center",
        "User Guide",
        "Community Forum",
        "Feedback",
        "Support",
    ];

    const socialLinks = [
        { icon: facebookIcon, label: "Facebook" },
        { icon: instagramIcon, label: "Instagram" },
        { icon: xIcon, label: "X (Twitter)" },
        { icon: linkedinIcon, label: "LinkedIn" },
        { icon: ytIcon, label: "YouTube" },
    ];

    const footerLinks = [
        "Privacy Policy",
        "Terms of Service",
        "Cookie Settings",
    ];

    return (
        <footer className="w-full bg-white mt-20 pt-10 pb-6">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10">

                <div className="md:col-span-2 lg:col-span-2">
                    <div className="flex items-center mb-6">
                        <img
                            src={logo}
                            alt="logo"
                            className="w-16 h-16 md:w-[170px] md:h-[100px] object-contain"
                        />
                    </div>

                    <p className="roboto font-normal text-[15px] text-black mb-6">
                        Subscribe to our newsletter for the latest features and updates <br />
                        delivered to you.
                    </p>

                    <div className="flex flex-col items-center sm:flex-row gap-3 max-w-md">
                        <input
                            type="email"
                            placeholder="Your email here"
                            className="flex-1 border md:w-[296px] md:h-[39px] py-3 px-4 outline-none placeholder:dm placeholder:text-[#666666]"
                        />
                        <button className="bg-[#FF3E54] text-white md:w-24 md:h-[39px] px-6 py-3 rounded-md hover:bg-[#ff2642] transition flex items-center justify-center">
                            Join
                        </button>
                    </div>

                    <p className="roboto text-[10px] text-black font-normal mt-3 max-w-md">
                        By subscribing, you consent to our Privacy Policy and agree to receive updates.
                    </p>
                </div>

                <div>
                    <h3 className="font-semibold roboto text-black mb-4">Useful Links</h3>
                    <ul className="space-y-2 text-[11px] text-sm font-normal text-black roboto">
                        {usefulLinks.map((item, idx) => (
                            <li key={idx}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold roboto text-black mb-4">Resources</h3>
                    <ul className="space-y-2 text-[11px] text-sm font-normal text-black roboto">
                        {resources.map((item, idx) => (
                            <li key={idx}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold roboto text-black mb-4">Connect With Us</h3>
                    <ul className="space-y-2 text-[11px] text-sm font-normal text-black roboto">
                        {socialLinks.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                                <img src={item.icon} alt={item.label} className="w-5 h-5" />
                                {item.label}
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

            <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-black flex flex-col md:flex-row justify-between">
                <p className="roboto font-normal text-[11px] text-black">© 2024 Osumare. All rights reserved.</p>

                <div className="flex gap-4 mt-3 md:mt-0 mb-15">
                    {footerLinks.map((link, idx) => (
                        <span key={idx} className="roboto font-normal text-[11px] text-black underline">
                          {link}
                        </span>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
