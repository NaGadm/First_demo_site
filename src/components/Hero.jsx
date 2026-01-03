export default function Hero() {
  return (
    <section className="bg-blue-50 pt-24">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900">
            We build modern software solutions for startups
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            From web applications to custom software, we help startups
            build scalable, user-friendly digital products.
          </p>

          <div className="mt-8 flex space-x-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Start a Project
            </button>

            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-100 transition">
              View Services
            </button>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="hidden md:block">
          <img
            src="/hero-illustration.svg"
            alt="Software development"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
}
