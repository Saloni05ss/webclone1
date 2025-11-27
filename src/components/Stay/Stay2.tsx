import { Link } from "react-router-dom";


const Stay2 = () => {
    return (
        <div className="bg-stone-200 min-h-screen flex items-center justify-center px-6 py-12">
            <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Left Text Section */}
                <div className="text-center md:text-left max-w-sm">
                    <h2 className="text-4xl font-serif text-[#0e2a47] mb-2">Book your<br />stay now</h2>
                    <p className="uppercase text-sm tracking-wider text-blue-600 font-semibold">and enjoy</p>
                </div>

                {/* Center Image Section */}
                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" // Replace with your actual path or imported image
                        alt="Resort Overview"
                        className="w-[500px] h-auto rounded-md object-cover shadow-md"
                    />
                </div>

                {/* Right Button Section */}
                <Link to='/book'>
                    <div className="bg-[#001f3f] flex items-center justify-center">
                        <button className="text-white px-8 py-4 border border-white  text-lg">
                            Book now
                        </button>
                    </div>

                </Link>
            </div>
        </div>
    );
};

export default Stay2;
