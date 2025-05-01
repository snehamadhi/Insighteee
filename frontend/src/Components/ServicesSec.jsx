const services = [
  {
    title: "Homecare",
    img: "/assests/homecarepic.jpg",
    href:"/homecare"
  },
  {
    title: "Counselling",
    img: "/assests/counsellingpic.jpg",
    href:"/counselling"
  },
  {
    title: "School Services",
    img: "/assests/schoolservicespic.jpg",
    href:"/shadow-teaching"
  },
];

const ServiceCard = ({ title, img, href }) => {
  return (
    <div className="w-64 h-auto bg-white shadow-lg rounded-3xl overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl flex flex-col items-center">
      {/* Image Section */}
      <div className="w-full h-48">
        <a href={href}><img
          src={img}
          alt={title}
          className="w-full h-full object-cover"
        /></a>
      </div>

      {/* Text Below Image */}
      <div className="p-6 text-center">
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      </div>
    </div>
  );
};


const ServicesSection = () => {
  return (
    <section className="relative w-full px-16 py-40 bg-gray-100 ">
      <h2 className="text-4xl font-bold text-gray-800 text-center mb-10">We Serve Your Every Need</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 place-items-center">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
