import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import { useRef } from "react";

const articles = [
  {
    title: "How to Help Children Cope with Stress",
    author: "Insighte Staff",
    img: "/assests/articleimg4.jpeg",
    link: "#",
  },
  {
    title: "The Power of Mindfulness in Child Development",
    author: "Insighte Staff",
    img: "/assests/articleimg2.jpeg",
    link: "#",
  },
  {
    title: "Supporting Kids with Learning Differences",
    author: "Insighte Staff",
    img: "/assests/articleimg3.jpeg",
    link: "#",
  },
  {
    title: "Creating a Calm Environment at Home",
    author: "Insighte Staff",
    img: "/assests/articleimg1.jpeg",
    link: "#",
  },
];

   

const ArticleCard = ({ title, author, img, link }) => {
  return (
    <div className="min-w-[280px] md:min-w-[350px] bg-white shadow-lg rounded-xl overflow-hidden transition-transform duration-300 hover:scale-105">
      <img
        src={img}
        alt={title}
        className="w-full h-48 object-cover rounded-xl"
      />
      <div className="p-4">
        <p className="text-sm text-gray-600 font-medium">{author}</p>
        <h3 className="text-lg font-semibold text-gray-900 mt-2 line-clamp-2">{title}</h3>
        <a
          href={link}
          className="flex items-center mt-3 text-blue-600 font-medium hover:text-blue-800 transition-all"
        >
          Read more
        </a>
      </div>
    </div>
  );
};



      
const ArticlesSection = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full px-6 md:px-16 py-12 bg-gray-100 relative">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Articles you may find helpful</h2>
      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full shadow-lg hover:bg-gray-700 focus:outline-none"
        >
          <FaChevronLeft size={20} />
        </button>
        <div ref={scrollRef} className="overflow-x-auto scrollbar-hide flex gap-6 snap-x snap-mandatory px-10 py-2">
          {articles.map((article, index) => (
            <div key={index} className="snap-start">
              <ArticleCard {...article} />
            </div>
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full shadow-lg hover:bg-gray-700 focus:outline-none"
        >
          <FaChevronRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default ArticlesSection;
