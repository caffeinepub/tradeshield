import {
  AlertCircle,
  CheckCircle,
  FileCheck,
  RefreshCw,
  Shield,
  Users,
} from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

const features = [
  {
    icon: <Shield className="w-10 h-10" />,
    title: "Escrow Payment System",
    desc: "Our RBI-regulated escrow system holds buyer funds securely until delivery is confirmed. No more advance payment risks or post-delivery payment failures.",
    points: [
      "Regulated escrow accounts",
      "Instant payment confirmation",
      "Conditional fund release",
      "Full audit trail",
    ],
    color: "#1E73BE",
  },
  {
    icon: <AlertCircle className="w-10 h-10" />,
    title: "Fraud Protection",
    desc: "Multi-layer AI-powered fraud detection monitors every transaction. We identify and block suspicious activities before they impact your business.",
    points: [
      "AI transaction monitoring",
      "Supplier blacklist database",
      "Identity verification",
      "Real-time alerts",
    ],
    color: "#0C6A6A",
  },
  {
    icon: <FileCheck className="w-10 h-10" />,
    title: "Dispute Resolution",
    desc: "Our dedicated dispute resolution team reviews cases from both sides and delivers fair outcomes within 7 business days, backed by documentation.",
    points: [
      "Dedicated mediation team",
      "Evidence-based resolution",
      "7-day turnaround SLA",
      "Transparent process",
    ],
    color: "#2FA84F",
  },
  {
    icon: <Users className="w-10 h-10" />,
    title: "Verified Suppliers",
    desc: "Every supplier on TradeShield is KYC verified, GST registered, and business credential checked. Trade only with trustworthy partners.",
    points: [
      "KYC verification",
      "GST number validation",
      "Business credential check",
      "Rating & review system",
    ],
    color: "#0B3D66",
  },
  {
    icon: <RefreshCw className="w-10 h-10" />,
    title: "Easy Refunds",
    desc: "If delivery fails or a valid dispute is raised, get your full refund within 3-5 business days. No questions, no delays, no hassle.",
    points: [
      "3-5 day refund processing",
      "Full amount returned",
      "No deduction on valid claims",
      "Automated refund tracking",
    ],
    color: "#6D28D9",
  },
];

export default function Features() {
  useEffect(() => {
    document.title = "Features - TradeShield B2B Payment Protection";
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
          Platform Features
        </h1>
        <p className="text-blue-100 text-lg">
          Everything you need for secure, transparent B2B trade
        </p>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((f) => (
            <Card
              key={f.title}
              className="border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-8">
                <div className="flex gap-5">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 text-white"
                    style={{ backgroundColor: f.color }}
                  >
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {f.title}
                    </h3>
                    <p className="text-gray-500 mb-4 leading-relaxed">
                      {f.desc}
                    </p>
                    <ul className="space-y-1">
                      {f.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/pricing">
            <Button
              size="lg"
              style={{ backgroundColor: "#1E73BE" }}
              className="text-white"
            >
              View Pricing
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
