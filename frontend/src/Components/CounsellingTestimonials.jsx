const CounsellingTestimonials = () => {
    return (
      <section className="bg-[#f4f6f9] py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
            Testimonials
          </h2>
  
          <div className="bg-white rounded-2xl shadow-md flex flex-col md:flex-row items-center text-left p-8 md:p-12 max-w-5xl mx-auto">
            {/* Image/Icon */}
            <div className="w-full md:w-1/3 flex justify-center mb-8 md:mb-0">
              <img
                src="\assests\5startestimonial.jpg" // replace with your actual path
                alt="Testimonial icon"
                className="w-48 h-48 object-contain"
              />
            </div>
  
            {/* Testimonial Content */}
            <div className="w-full md:w-2/3 md:pl-10">
              <div className="text-4xl text-gray-400 mb-2">“</div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                I'm very impressed by Insighte
              </h3>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                Last year, amidst significant emotional and physical changes, particularly the transition to a new school, we recognized our child's need for support. Ume, our child's counseling psychologist, has successfully established a strong connection with our child, actively contributing to the development of her self-esteem. We've noticed a remarkable improvement in Kaveri's confidence since working with Ume. It's evident that Ume's positive and can-do attitude has played a significant role in fostering this positive change. We are genuinely pleased with the progress and appreciate Ume's dedication to our child's well-being. Overall, we feel like a cohesive team, working together towards our child's mental health and overall development.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default CounsellingTestimonials;
  