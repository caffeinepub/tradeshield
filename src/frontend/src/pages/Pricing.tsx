import { CheckCircle } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

const tiers = [
  {
    name: "Starter",
    price: "Free",
    freq: "",
    txnFee: "1.5% per transaction",
    desc: "Perfect for businesses just getting started with secure trade.",
    features: [
      "Up to 10 transactions/month",
      "Basic escrow protection",
      "Email support",
      "KYC verified suppliers",
      "Transaction dashboard",
    ],
    cta: "Get Started",
    ctaLink: "/signup",
  },
  {
    name: "Growth",
    price: "₹999",
    freq: "/month",
    txnFee: "0.8% per transaction",
    desc: "For growing SMEs that need unlimited protected transactions.",
    features: [
      "Unlimited transactions",
      "Priority dispute resolution",
      "Phone + email support",
      "Advanced fraud detection",
      "Dashboard analytics",
      "Bulk transaction upload",
    ],
    cta: "Start Free Trial",
    ctaLink: "/signup",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "₹2,999",
    freq: "/month",
    txnFee: "0.5% per transaction",
    desc: "For large exporters and wholesalers with custom requirements.",
    features: [
      "Custom transaction limits",
      "Dedicated account manager",
      "REST API integration",
      "Custom SLA agreements",
      "White-label option",
      "Priority 24/7 support",
    ],
    cta: "Contact Sales",
    ctaLink: "/contact",
  },
];

export default function Pricing() {
  useEffect(() => {
    document.title = "Pricing - TradeShield B2B Escrow Plans";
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
          Simple, Transparent Pricing
        </h1>
        <p className="text-blue-100 text-lg">
          No hidden fees. No surprises. Only fair pricing.
        </p>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((t) => (
            <Card
              key={t.name}
              className={`relative border-2 ${t.highlight ? "border-[#1E73BE] shadow-2xl scale-105" : "border-gray-200"}`}
            >
              {t.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge
                    style={{ backgroundColor: "#1E73BE" }}
                    className="text-white px-4 py-1"
                  >
                    Most Popular
                  </Badge>
                </div>
              )}
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  {t.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4">{t.desc}</p>
                <div className="mb-1">
                  <span
                    className="text-4xl font-extrabold"
                    style={{ color: "#0B3D66" }}
                  >
                    {t.price}
                  </span>
                  <span className="text-gray-500">{t.freq}</span>
                </div>
                <p className="text-sm text-gray-500 mb-6">+ {t.txnFee}</p>
                <ul className="space-y-2 mb-8">
                  {t.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to={t.ctaLink}>
                  <Button
                    className="w-full"
                    style={{
                      backgroundColor: t.highlight ? "#1E73BE" : undefined,
                    }}
                  >
                    {t.cta}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-16 bg-gray-50 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            All plans include
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {[
              "SSL Encryption",
              "RBI Compliant Escrow",
              "Fraud Monitoring",
              "24/7 Transaction Security",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
