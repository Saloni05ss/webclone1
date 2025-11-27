import {
    ListIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function HomePart5() {
    const features = [
        { icon: <ListIcon className="w-6 h-6" />, title: "In-Villa Spa Ritual" },
        { icon: <ListIcon className="w-6 h-6" />, title: "Lagoon Snorkeling" },
        { icon: <ListIcon className="w-6 h-6" />, title: "Pools of Paradise" },
    ];

    return (
        <div className="w-full bg-stone-200 pb-5 ">
        <div className=" rounded-3xl shadow-lg max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-2 gap-10 items-center  p-10 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 pt-5 justify-center overflow-hidden relative">
            {/* Left Column */}
            <div className="flex flex-col justify-center space-y-6">
                <h2 className="text-4xl md:text-5xl font-serif font-semibold leading-tight">
                    Included in <br /> your stay
                </h2>
                <img
                    src="https://thumbs.dreamstime.com/b/swimming-pool-4879330.jpg" // Replace with actual path or SVG
                    alt="Floaty Pool Icon"
                    className="w-50 h-50"
                />
            </div>

            {/* Right Column */}
            <div className="flex flex-col space-y-5">
                {features.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-4 border-b border-white/25 pb-3 hover:translate-x-1 transition-transform duration-200"
                    >
                        <div className="text-black">{item.icon}</div>
                        <span className="text-lg font-serif font-light">{item.title}</span>
                    </div>
                ))}
                <div className="mt-2 flex items-center gap-2 group cursor-pointer w-fit">
                    <div className="">
                        <Link
                            to="/experience"
                            className="inline-flex items-center text-slate-800 font-semibold text-lg hover:text-sky-600 transition-colors duration-300 group z-40 mt-5"
                        >
                            <span className="w-2 h-2 bg-sky-600 rounded-full mr-3"></span>
                            Learn More
                            <div className="ml-2 w-0 group-hover:w-12 h-0.5 bg-sky-600 transition-all duration-300"></div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </div>
    );
}
