import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 pb-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              Let’s Talk About Your Idea
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Whether you’re a startup or a growing business, we’re here to help
              you turn ideas into reliable digital products.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid gap-8 mt-16 md:grid-cols-3">
            
            <div className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-600">Email Us</h3>
              <p className="mt-4 text-gray-600">
                For project inquiries and partnerships.
              </p>
              <p className="mt-4 font-medium">
                contact@nagatech.com
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-600">Call Us</h3>
              <p className="mt-4 text-gray-600">
                Speak directly with our team.
              </p>
              <p className="mt-4 font-medium">
                +91 XXXXX XXXXX
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-600">Visit Us</h3>
              <p className="mt-4 text-gray-600">
                We are based in Tamil Nadu, serving clients across India.
              </p>
              <p className="mt-4 font-medium">
                Tamil Nadu, India
              </p>
            </div>

          </div>

          {/* Why Contact Us */}
          <div className="mt-24 grid gap-12 md:grid-cols-2 items-center">
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Why Work With NaGaTech?
              </h2>
              <ul className="mt-6 space-y-4 text-gray-600">
                <li>✔ Startup-focused development approach</li>
                <li>✔ Clean, scalable, and maintainable code</li>
                <li>✔ Transparent communication</li>
                <li>✔ On-time project delivery</li>
                <li>✔ Long-term support & maintenance</li>
              </ul>
            </div>

            <div className="bg-blue-600 text-white rounded-2xl p-10">
                <h3 className="text-2xl font-semibold">
                    Connect With Us
                </h3>

                <p className="mt-4 text-blue-100">
                    Follow us on social media or message us directly.  
                    We’re always happy to connect.
                </p>

                <div className="mt-8 space-y-4">
                    <a href="https://wa.me/91XXXXXXXXXX"
                        target="_blank"
                        className="block bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-100 transition text-center">
                        💬 WhatsApp
                    </a>

                    <a href="https://instagram.com/your_instagram"
                        target="_blank"
                        className="block bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-100 transition text-center">
                        📸 Instagram
                    </a>
                    <a href="https://facebook.com/your_facebook"
                        target="_blank"
                        className="block bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-100 transition text-center">
                        📘 Facebook
                    </a>
                </div>
            </div>


          </div>

          {/* Business Hours */}
          <div className="mt-24 text-center">
            <h3 className="text-2xl font-semibold text-gray-900">
              Business Hours
            </h3>
            <p className="mt-4 text-gray-600">
              Monday – Friday: 9:00 AM – 6:00 PM  
              <br />
              Saturday – Sunday: Closed
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
