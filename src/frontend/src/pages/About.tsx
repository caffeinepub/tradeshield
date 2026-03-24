import { Eye, Heart, Shield, Target } from "lucide-react";
import { useEffect } from "react";
import { Card, CardContent } from "../components/ui/card";

const values = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Security First",
    desc: "Every feature is built with security at its core. We never compromise on protecting your money.",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Transparency",
    desc: "Clear processes, no hidden fees, and real-time visibility into every transaction.",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "SME Focused",
    desc: "Built specifically for Indian SMEs, traders, and exporters who deserve enterprise-grade protection.",
  },
  {
    icon: <Eye className="w-6 h-6" />,
    title: "Innovation",
    desc: "Continuously improving our platform with the latest fintech innovations and AI tools.",
  },
];

export default function About() {
  useEffect(() => {
    document.title = "About TradeShield - Mission & Vision";
  }, []);
  return (
    <div>
      <div
        style={{
          background: "linear-gradient(135deg, #0B3D66 0%, #0C6A6A 100%)",
        }}
        className="py-16 text-center"
      >
        <h1 className="text-4xl font-bold text-white mb-3">
          About TradeShield
        </h1>
        <p className="text-blue-100 text-lg">
          Building trust in B2B payments across India
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Story */}
        <div className="mb-16 text-center">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "#0B3D66" }}>
            Our Story
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            TradeShield was founded in 2022 by a team of fintech veterans and
            former trade finance professionals who witnessed firsthand the
            devastating impact of payment fraud on Indian SMEs. We've seen
            businesses lose crores to fraudulent suppliers and unscrupulous
            buyers. We built TradeShield to put an end to that.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card className="border-l-4" style={{ borderLeftColor: "#1E73BE" }}>
            <CardContent className="p-6">
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: "#0B3D66" }}
              >
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To build unwavering trust in B2B payments across India by
                providing secure, transparent, and accessible escrow solutions
                that empower every SME, trader, wholesaler, and exporter to
                transact with confidence.
              </p>
            </CardContent>
          </Card>
          <Card className="border-l-4" style={{ borderLeftColor: "#2FA84F" }}>
            <CardContent className="p-6">
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: "#0B3D66" }}
              >
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A safe and transparent trade ecosystem where every Indian
                business, regardless of size, can grow without fear of payment
                fraud. We envision an India where B2B trade is as trusted as
                banking.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <h2
          className="text-2xl font-bold text-center mb-8"
          style={{ color: "#0B3D66" }}
        >
          Our Values
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {values.map((v) => (
            <div key={v.title} className="flex gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-white"
                style={{ backgroundColor: "#1E73BE" }}
              >
                {v.icon}
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-1">{v.title}</h4>
                <p className="text-sm text-gray-500">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h2
            className="text-2xl font-bold text-center mb-8"
            style={{ color: "#0B3D66" }}
          >
            TradeShield by the Numbers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { n: "10,000+", l: "Active Businesses" },
              { n: "₹500Cr+", l: "Transactions Protected" },
              { n: "99.8%", l: "Dispute Resolution Rate" },
              { n: "15 States", l: "Across India" },
            ].map((s) => (
              <div key={s.l}>
                <div
                  className="text-3xl font-extrabold mb-1"
                  style={{ color: "#1E73BE" }}
                >
                  {s.n}
                </div>
                <div className="text-sm text-gray-500">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
