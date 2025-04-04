const services = [
    {
      title: "Homecare",
      img: "https://via.placeholder.com/150", 
    },
    {
      title: "Counselling",
      img: "https://via.placeholder.com/150",
    },
    {
      title: "School Services",
      img: "https://via.placeholder.com/150",
    },
  ];
  
  const ServiceCard = ({ title, description, img }) => {
    return (
      <div className="w-64 h-auto bg-white shadow-lg rounded-3xl overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl flex flex-col items-center trans">
        {/* Bigger Image Section (Centered) */}
        <div className="bg-gray-100 flex items-center justify-center w-full py-8 rounded-t-3xl">
          <img src={img} alt={title} className="w-40 h-40 object-contain transition-transform duration-500 hover:scale-110" />
        </div>
  
        {/* Text Below Image (Centered) */}
        <div className="p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600 mt-2">{description}</p>
        </div>
      </div>
    );
  };
  
  const ServicesSection = () => {
    return (
      <section className="relative w-full px-16 py-20
      bg-gradient-to-r from-pink-100 via-purple-300 to-pink-200
      animate-gradientMove rounded-[50px]">
        <div className="w-[90%] max-w-6xl mx-auto px-6 text-center bg-gradient-to-r from-pink-50 to-purple-100 rounded-3xl shadow-xl p-14">
          <h2 className="text-4xl font-bold text-purple-900 mb-10">We Serve Your Every Need</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 place-items-center">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>
    );
  }; 
  
  export default ServicesSection;
  