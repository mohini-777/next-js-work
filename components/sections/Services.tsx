const services = [
  {
    title: "Interior House Painting",
    image: "/images/service-img.png",
  },
  {
    title: "Custom Style Painting",
    image: "/images/service-img.png",
  },
  {
    title: "Small Paint Projects",
    image: "/images/service-img.png",
  },
  {
    title: "Rooms Painting",
    image: "/images/service-img.png",
  },
  {
    title: "Exterior House Painting",
    image: "/images/service-img.png",
  },
  {
    title: "Quality Painting",
    image: "/images/service-img.png",
  },
];

export default function Services() {
  return (
    <section className="bg-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section heading */}
        <h5 className="text-sm font-semibold text-[#E54521] uppercase">
          What we offer
        </h5>
        <h2 className="text-4xl font-bold mt-2 mb-10 text-[#121212] pt-2">
          Our Services
        </h2>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition"
            >
              <img
                src={service.image}
                alt={service.title}
                className="h-[250px] w-full object-cover"
              />

              <div className="p-5">
                <h3 className="font-semibold text-lg text-black">
                  {service.title}
                </h3>

                <button className="mt-3 text-sm text-[#121212] font-medium">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
