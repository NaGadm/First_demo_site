export default function Services() {
  const services = [
    {
      title: "Web Development",
      description:
        "Modern, fast, and SEO-friendly websites using latest technologies.",
    },
    {
      title: "Mobile App Development",
      description:
        "Cross-platform mobile applications with smooth performance.",
    },
    {
      title: "UI / UX Design",
      description:
        "Clean and user-friendly designs focused on great user experience.",
    },
    {
      title: "Custom Software",
      description:
        "Tailor-made software solutions built for your business needs.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900">
          Our Services
        </h2>
        <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
          We help startups and businesses build scalable, secure, and
          user-friendly digital products.
        </p>

        <div className="grid gap-8 mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="border rounded-xl p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-blue-600">
                {service.title}
              </h3>
              <p className="mt-4 text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
