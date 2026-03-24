import { ArrowDown, Building, CheckCircle, Lock, Shield } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

const steps = [
  {
    n: "01",
    icon: <Building className="w-8 h-8" />,
    title: "Buyer Makes Payment",
    desc: "The buyer initiates a secure payment through TradeShield. Funds are transferred via UPI, NEFT, RTGS, or card and deposited into our regulated escrow account.",
    details: [
      "Payment confirmation sent instantly",
      "Transaction ID generated",
      "Supplier notified to prepare shipment",
    ],
    color: "#1E73BE",
  },
  {
    n: "02",
    icon: <Lock className="w-8 h-8" />,
    title: "Money Held in Escrow",
    desc: "Funds are safely held in a Reserve Bank of India compliant escrow account. Neither buyer nor supplier has direct access until conditions are met.",
    details: [
      "Regulated RBI escrow account",
      "SSL-encrypted transactions",
      "Real-time balance visibility",
    ],
    color: "#0C6A6A",
  },
  {
    n: "03",
    icon: <CheckCircle className="w-8 h-8" />,
    title: "Supplier Delivers",
    desc: "The supplier ships goods or delivers services per the agreed terms. Both parties can track delivery status and upload proof of fulfillment.",
    details: [
      "Upload delivery proof",
      "Track shipment status",
      "Buyer notified on delivery",
    ],
    color: "#2FA84F",
  },
  {
    n: "04",
    icon: <Shield className="w-8 h-8" />,
    title: "Buyer Approves → Funds Released",
    desc: "Once the buyer confirms satisfaction, TradeShield instantly releases funds to the supplier. If there's a dispute, our team mediates within 7 days.",
    details: [
      "Instant fund transfer to supplier",
      "Digital payment receipt",
      "Transaction record archived",
    ],
    color: "#0B3D66",
  },
];

export default function HowItWorks() {
  useEffect(() => {
    document.title = "How It Works - TradeShield Escrow Process";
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
          How TradeShield Works
        </h1>
        <p className="text-blue-100 text-lg">
          A transparent 4-step process for 100% secure B2B payments
        </p>
      </div>
      <div className="max-w-3xl mx-auto px-4 py-16">
        {steps.map((s, i) => (
          <div key={s.n}>
            <Card className="border-l-4" style={{ borderLeftColor: s.color }}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${s.color}20`, color: s.color }}
                  >
                    {s.icon}
                  </div>
                  <div className="flex-1">
                    <div
                      className="text-xs font-bold uppercase tracking-wider mb-1"
                      style={{ color: s.color }}
                    >
                      Step {s.n}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {s.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{s.desc}</p>
                    <ul className="space-y-1">
                      {s.details.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2 text-sm text-gray-500"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
            {i < steps.length - 1 && (
              <div className="flex justify-center py-4">
                <ArrowDown className="w-6 h-6 text-gray-300" />
              </div>
            )}
          </div>
        ))}
        <div className="text-center mt-12">
          <Link to="/signup">
            <Button
              size="lg"
              style={{ backgroundColor: "#2FA84F" }}
              className="text-white"
            >
              Get Started Free
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
