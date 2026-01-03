import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  const services = [
    {
      title: "Web Development",
      description:
        "Fast, secure, and scalable websites built using modern frameworks and best practices.",
      image: "/services/web-dev.png",
    },
    {
      title: "Mobile App Development",
      description:
        "Cross-platform mobile applications focused on performance and great user experience.",
      image: "/services/mobile-app.png",
    },
    {
      title: "UI / UX Design",
      description:
        "User-centered design that improves usability, accessibility, and visual appeal.",
      image: "/services/ui-ux.png",
    },
    {
      title: "Custom Software",
      description:
        "Tailor-made software solutions designed to solve real business problems.",
      image: "/services/custom-software.png",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="pt-32 pb-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header */}
          <div className="max-w-3xl">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
              What We Do
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-gray-900">
              Our Services
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              We help startups and businesses design, build, and scale digital
              products using modern technologies.
            </p>
          </div>

          {/* Services Grid */}
          <div className="mt-20 grid gap-12 md:grid-cols-2">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl p-10 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Icon / Image */}
                <div className="relative w-16 h-16">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-contain"
                  />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition">
                  {service.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6">
                  <span className="text-blue-600 font-medium">
                    Learn more →
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-28 text-center">
            <h2 className="text-3xl font-bold text-gray-900">
              Have an idea or project in mind?
            </h2>
            <p className="mt-4 text-gray-600">
              Let’s build something impactful together.
            </p>

            <a
              href="/contact"
              className="inline-block mt-8 bg-blue-600 text-white px-8 py-4 rounded-xl font-medium hover:bg-blue-700 transition"
            >
              Contact Us
            </a>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
