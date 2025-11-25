import React from 'react'
import ficon1 from '../assets/ficon1.svg'
import ficon2 from '../assets/ficon2.svg'
import ficon3 from '../assets/ficon3.svg'
import ficon4 from '../assets/ficon4.svg'
import FeatureCard from './FeatureCard';

function Features() {
    const features = [
        {
            icon: ficon1,
            number: "01",
            title: "User-Friendly Interface",
            description: "Our platform offers seamless task management to boost your efficiency."
        },
        {
            icon: ficon2,
            number: "02",
            title: "Collaborate & Share Effortlessly",
            description: "Invite team members to work together and achieve your goals faster."
        },
        {
            icon: ficon3,
            number: "03",
            title: "Effortless Collaboration",
            description: "Invite team members to work together and achieve your goals faster."
        },
        {
            icon: ficon4,
            number: "04",
            title: "Seamless Access",
            description: "Stay connected and manage your tasks on the go with ease."
        },
    ];
    return (
        <section className="w-full pt-[82px] pb-20 bg-white relative">
            <div className="max-w-4xl mx-auto text-center px-4 mt-10 lg:mt-0">
                <h1 className="font-bold roboto text-[32px] md:text-[40px] lg:text-[40px] text-[#0E1F51]">
                    Transform Your Productivity with Our Innovative To-Do List Features
                </h1>
            </div>
            <div className="flex flex-wrap gap-8 justify-center mt-10">
                {features.map((item, index) => (
                    <FeatureCard
                        key={index}
                        icon={item.icon}
                        number={item.number}
                        title={item.title}
                        description={item.description}
                    />
                ))}
            </div>
        </section>

    )
}

export default Features
