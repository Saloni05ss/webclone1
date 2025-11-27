import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const ViewAll = () => {
  return (
    <div className="pt-28 pl-10 pb-10 flex items-center bg-stone-200">
      <Link to="/stay">
        <div className="bg-[#001f3f] flex items-center justify-center">
          <button className="text-white px-8 py-4 border border-white text-lg flex items-center gap-2">
            View All <ChevronRight />
          </button>
        </div>
      </Link>
    </div>
  );
};

export default ViewAll;

