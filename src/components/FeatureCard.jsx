const  FeatureCard = ({ icon, number, title, description }) => {
    return (
        <div className="w-[260px] md:w-[263px] md:h-[334px] bg-[#F7F7FA] rounded-2xl p-6 relative">

            <p className="raleway absolute top-1 right-4 text-[28px] md:text-[48px] font-bold text-[#e0e2e7]">
                {number}
            </p>

            <div className="bg-white w-20 h-20 md:w-20 md:h-20 rounded-[10px] flex items-center justify-center">
                <img loading="lazy" src={icon} alt="" className="w-12 h-12 mb-4" />
            </div>

            <h3 className="roboto text-[#0E1F51] font-semibold md:text-[18px] mb-2 leading-5 h-14 flex items-end">
                {title}
            </h3>


            <div className="flex items-center gap-2 mb-3 pt-5">
                <div className="w-16 md:w-[60px] md:h-1.5 h-[3px] bg-[#FF4B5C] rounded"></div>
                <div className="w-4 md:w-5 md:h-1.5 h-[3px] bg-[#FF4B5C] rounded"></div>
            </div>

            <p className="text-black font-normal text-[16px] pt-5">
                {description}
            </p>
        </div>
    );
}

export default FeatureCard
