import { Mail, MapPin, Phone, Shield } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #0B3D66, #0C6A6A)",
                }}
              >
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">TradeShield</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your Trade, Fully Protected. India's most trusted B2B payment
              protection platform.
            </p>
          </div>

          {/* Site Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Platform</h4>
            <div className="flex flex-col gap-2 text-sm">
              {["/features", "/how-it-works", "/pricing", "/about"].map(
                (path) => (
                  <Link
                    key={path}
                    to={path}
                    className="hover:text-white transition-colors capitalize"
                  >
                    {path.replace("/", "").replace("-", " ")}
                  </Link>
                ),
              )}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-3">Resources</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/blog" className="hover:text-white transition-colors">
                Blog
              </Link>
              <Link
                to="/contact"
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
              <Link to="/login" className="hover:text-white transition-colors">
                Login
              </Link>
              <Link to="/signup" className="hover:text-white transition-colors">
                Sign Up
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" /> +91 98765 43210
              </a>
              <a
                href="mailto:support@tradeshield.in"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" /> support@tradeshield.in
              </a>
              <span className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" /> Mumbai,
                Maharashtra, India
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-500">
          © 2026 TradeShield. All rights reserved. | Securing B2B Trade in India
        </div>
      </div>
    </footer>
  );
}
