export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3">
        
        {/* Company */}
        <div>
          <h3 className="text-xl font-bold text-white">NaGaTech</h3>
          <p className="mt-4 text-sm">
            Building modern software solutions for startups and businesses.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-lg font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Home</li>
            <li>Services</li>
            <li>Projects</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold text-white">Contact</h4>
          <p className="mt-4 text-sm">Email: contact@nagatech.com</p>
          <p className="text-sm">Phone: +91 XXXXX XXXXX</p>
        </div>
      </div>

      <div className="text-center text-sm border-t border-gray-700 py-4">
        © {new Date().getFullYear()} NaGaTech. All rights reserved.
      </div>
    </footer>
  );
}
