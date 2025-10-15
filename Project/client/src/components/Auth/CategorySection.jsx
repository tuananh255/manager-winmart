import { danhmuc } from "../../data";
import { useNavigate } from "react-router-dom";

export default function CategorySection() {
  const navigate = useNavigate();

  return (
    <section className=" mx-auto px-4 py-10">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6">
        {danhmuc.map((cat, idx) => (
          <div
            key={idx}
            onClick={() => navigate(`/danh-muc/${cat.slug}`)}
            className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer text-center transform hover:-translate-y-1 hover:scale-105"
          >
            <div className="w-14 h-14 mb-2 overflow-hidden rounded-full bg-gray-50 flex items-center justify-center transition-all duration-300 group-hover:bg-yellow-100">
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <span className="text-sm font-medium text-gray-700 hover:text-[#2a83e9] transition-colors duration-300">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
