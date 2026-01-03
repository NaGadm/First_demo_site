import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="pt-36 pb-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6 grid gap-16 md:grid-cols-2 items-center">
          
          {/* Left */}
          <div>
            <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-wide">
              Startup Software Company
            </span>

            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              We build modern digital products for growing businesses
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-xl">
              From idea to launch, we help startups and companies design,
              develop, and scale reliable software solutions.
            </p>

            <div className="mt-10 flex gap-6">
              <Link
                href="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-medium hover:bg-blue-700 transition"
              >
                Start a Project
              </Link>

              <Link
                href="/projects"
                className="text-blue-600 font-medium hover:underline"
              >
                View Our Work →
              </Link>
            </div>
          </div>

          {/* Right (Visual block instead of image) */}
          <div className="hidden md:block">
            <div className="relative bg-white rounded-3xl shadow-xl p-10">
              <div className="space-y-6">
                <div className="h-4 w-3/4 bg-blue-100 rounded"></div>
                <div className="h-4 w-full bg-gray-100 rounded"></div>
                <div className="h-4 w-5/6 bg-gray-100 rounded"></div>
                <div className="h-32 bg-blue-50 rounded-xl"></div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* STATS / TRUST */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid gap-12 md:grid-cols-3 text-center">
          <div>
            <h3 className="text-4xl font-extrabold text-blue-600">10+</h3>
            <p className="mt-2 text-gray-600">Projects Completed</p>
          </div>
          <div>
            <h3 className="text-4xl font-extrabold text-blue-600">100%</h3>
            <p className="mt-2 text-gray-600">Client Satisfaction</p>
          </div>
          <div>
            <h3 className="text-4xl font-extrabold text-blue-600">Startup-Focused</h3>
            <p className="mt-2 text-gray-600">Development Approach</p>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              What We Do
            </h2>
            <p className="mt-4 text-gray-600">
              We provide end-to-end software development services tailored for
              startups and modern businesses.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {[
              "Web Development",
              "Mobile Apps",
              "UI / UX Design",
              "Custom Software",
            ].map((service, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold text-gray-900">
                  {service}
                </h3>
                <p className="mt-4 text-gray-600 text-sm">
                  Modern, scalable solutions built with best practices.
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/services"
              className="text-blue-600 font-medium hover:underline"
            >
              View all services →
            </Link>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            How We Work
          </h2>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {[
              ["01", "Understand", "We analyze your idea and business goals."],
              ["02", "Build", "We design and develop scalable solutions."],
              ["03", "Launch & Support", "We deploy and support your product."],
            ].map(([num, title, desc]) => (
              <div key={num}>
                <span className="text-blue-600 font-bold text-lg">{num}</span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 bg-blue-600 text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to build something great?
        </h2>
        <p className="mt-4 text-blue-100">
          Let’s turn your idea into a powerful digital product.
        </p>

        <Link
          href="/contact"
          className="inline-block mt-10 bg-white text-blue-600 px-10 py-4 rounded-xl font-medium hover:bg-blue-100 transition"
        >
          Contact Us
        </Link>
      </section>

      <Footer />
    </>
  );
}
