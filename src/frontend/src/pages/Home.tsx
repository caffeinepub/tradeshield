import {
  AlertCircle,
  ArrowRight,
  Building,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  FileCheck,
  Lock,
  RefreshCw,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

const faqs = [
  {
    q: "Is my money safe with TradeShield?",
    a: "Yes. All payments are held in a regulated escrow account. Funds are only released when you confirm delivery, ensuring 100% protection.",
  },
  {
    q: "What happens if I have a dispute?",
    a: "Our dedicated dispute resolution team reviews evidence from both parties and mediates a fair outcome within 7 business days.",
  },
  {
    q: "How do I get a refund?",
    a: "If the supplier fails to deliver or you raise a valid dispute, your funds are refunded within 3-5 business days to your original payment method.",
  },
  {
    q: "How are suppliers verified?",
    a: "All suppliers undergo KYC verification, GST verification, and business credential checks before listing on TradeShield.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept NEFT, RTGS, UPI, and all major credit/debit cards through our Razorpay integration.",
  },
  {
    q: "Is TradeShield RBI compliant?",
    a: "Yes. TradeShield operates under RBI guidelines for payment aggregators and maintains full regulatory compliance.",
  },
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "Kumar Textiles, Mumbai",
    role: "CEO",
    text: "TradeShield saved us from a ₹15 lakh fraud. The escrow system is foolproof. We now use it for every supplier transaction.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    company: "Sharma Exports, Surat",
    role: "Managing Director",
    text: "We've processed over 200 transactions safely through TradeShield. Peace of mind is priceless in international trade.",
    rating: 5,
  },
  {
    name: "Amit Patel",
    company: "Patel Wholesale, Ahmedabad",
    role: "Owner",
    text: "Dispute resolution is fast and fair. I had a delivery issue resolved in 5 days. Best platform for B2B trade in India.",
    rating: 5,
  },
];

const steps = [
  {
    n: "01",
    icon: <Building className="w-6 h-6" />,
    title: "Buyer Makes Payment",
    desc: "Buyer deposits funds securely into TradeShield's escrow account using UPI, NEFT, or card.",
  },
  {
    n: "02",
    icon: <Lock className="w-6 h-6" />,
    title: "Money Held in Escrow",
    desc: "Funds are locked safely in a regulated escrow — neither buyer nor supplier can access them yet.",
  },
  {
    n: "03",
    icon: <CheckCircle className="w-6 h-6" />,
    title: "Supplier Delivers",
    desc: "Supplier ships goods or delivers services as agreed. Both parties track status in real time.",
  },
  {
    n: "04",
    icon: <Shield className="w-6 h-6" />,
    title: "Buyer Approves",
    desc: "Once satisfied, buyer approves the transaction and funds are instantly released to the supplier.",
  },
];

const features = [
  {
    icon: <Shield className="w-6 h-6 text-white" />,
    title: "Escrow Payment System",
    desc: "Funds secured until delivery is confirmed.",
    bg: "#1E73BE",
  },
  {
    icon: <AlertCircle className="w-6 h-6 text-white" />,
    title: "Fraud Protection",
    desc: "AI-powered fraud detection on every transaction.",
    bg: "#0C6A6A",
  },
  {
    icon: <FileCheck className="w-6 h-6 text-white" />,
    title: "Dispute Resolution",
    desc: "Fair mediation with dedicated support team.",
    bg: "#2FA84F",
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    title: "Verified Suppliers",
    desc: "KYC + GST verified suppliers only.",
    bg: "#0B3D66",
  },
  {
    icon: <RefreshCw className="w-6 h-6 text-white" />,
    title: "Easy Refunds",
    desc: "Full refund within 3-5 days on valid disputes.",
    bg: "#6D28D9",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "Free",
    sub: "1.5% per transaction",
    features: [
      "Up to 10 transactions/month",
      "Basic escrow protection",
      "Email support",
      "KYC verified suppliers",
    ],
    cta: "Get Started",
  },
  {
    name: "Growth",
    price: "₹999",
    sub: "0.8% per transaction",
    features: [
      "Unlimited transactions",
      "Priority dispute resolution",
      "Phone + email support",
      "Advanced fraud detection",
      "Dashboard analytics",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "₹2,999",
    sub: "0.5% per transaction",
    features: [
      "Custom transaction limits",
      "Dedicated account manager",
      "API integration",
      "Custom SLA agreements",
      "White-label option",
    ],
    cta: "Contact Sales",
  },
];

export default function Home() {
  useEffect(() => {
    document.title =
      "TradeShield - Secure B2B Payment Protection Platform India";
  }, []);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div>
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, #0B3D66 0%, #0C6A6A 100%)",
        }}
        className="relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
              backgroundSize: "20px 20px",
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/20">
            🇮🇳 Trusted by 10,000+ Indian Businesses
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Secure Your Business Payments
            <br />
            with <span className="text-green-300">100% Protection</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            India's most trusted escrow platform for B2B trade. Protect every
            rupee with smart escrow, verified suppliers, and instant dispute
            resolution. <em>Your Trade, Fully Protected.</em>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button
                size="lg"
                style={{ backgroundColor: "#2FA84F" }}
                className="text-white font-semibold px-8 hover:opacity-90"
              >
                Start Secure Payment <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/signup">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 px-8"
              >
                Join as Supplier
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: "🔒", label: "SSL Secured" },
              { icon: "✅", label: "Verified Suppliers" },
              { icon: "🛡️", label: "Escrow Protected" },
              { icon: "🏦", label: "RBI Compliant" },
            ].map((b) => (
              <div
                key={b.label}
                className="flex flex-col items-center gap-1 py-2"
              >
                <span className="text-2xl">{b.icon}</span>
                <span className="text-sm font-semibold text-gray-700">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-bold mb-3"
              style={{ color: "#0B3D66" }}
            >
              How TradeShield Works
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Simple, transparent, and secure — 4 steps to complete payment
              protection
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <Card
                key={s.n}
                className="border border-gray-200 hover:shadow-md transition-shadow"
              >
                <CardContent className="p-6">
                  <div
                    className="text-3xl font-extrabold mb-3"
                    style={{ color: "#1E73BE" }}
                  >
                    {s.n}
                  </div>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center mb-3"
                    style={{ backgroundColor: "#E8F4FD" }}
                  >
                    <span style={{ color: "#1E73BE" }}>{s.icon}</span>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {s.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/how-it-works">
              <Button
                variant="outline"
                style={{ borderColor: "#1E73BE", color: "#1E73BE" }}
              >
                Learn More <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-bold mb-3"
              style={{ color: "#0B3D66" }}
            >
              Everything You Need for Safe Trade
            </h2>
            <p className="text-gray-500">
              Built specifically for Indian B2B businesses
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <Card
                key={f.title}
                className="border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6 flex gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: f.bg }}
                  >
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{f.title}</h3>
                    <p className="text-sm text-gray-500">{f.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-bold mb-3"
              style={{ color: "#0B3D66" }}
            >
              Simple, Transparent Pricing
            </h2>
            <p className="text-gray-500">
              No hidden fees. Pay only for what you use.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricing.map((p) => (
              <Card
                key={p.name}
                className={`border-2 ${p.highlight ? "border-[#1E73BE] shadow-xl" : "border-gray-200"} relative`}
              >
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge
                      style={{ backgroundColor: "#1E73BE" }}
                      className="text-white"
                    >
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg text-gray-800 mb-1">
                    {p.name}
                  </h3>
                  <div
                    className="text-3xl font-extrabold mb-1"
                    style={{ color: "#0B3D66" }}
                  >
                    {p.price}
                    <span className="text-base font-normal text-gray-500">
                      /mo
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">{p.sub}</p>
                  <ul className="space-y-2 mb-6">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/signup">
                    <Button
                      className="w-full"
                      style={{
                        backgroundColor: p.highlight ? "#1E73BE" : undefined,
                      }}
                    >
                      {p.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-bold mb-3"
              style={{ color: "#0B3D66" }}
            >
              Trusted by Indian Businesses
            </h2>
            <p className="text-gray-500">See what our customers say</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card
                key={t.name}
                className="border border-gray-100 hover:shadow-md transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].slice(0, t.rating).map((star) => (
                      <Star
                        key={star}
                        aria-hidden="true"
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">
                    "{t.text}"
                  </p>
                  <div>
                    <div className="font-semibold text-gray-800">{t.name}</div>
                    <div className="text-xs text-gray-400">
                      {t.role}, {t.company}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-bold mb-3"
              style={{ color: "#0B3D66" }}
            >
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500">
              Everything you need to know about secure B2B payments
            </p>
          </div>
          <div className="space-y-2">
            {faqs.map((f, i) => (
              <div
                key={f.q}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-gray-800 hover:bg-gray-50"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {f.q}
                  {openFaq === i ? (
                    <ChevronUp className="w-4 h-4 text-gray-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        style={{
          background: "linear-gradient(135deg, #0B3D66 0%, #0C6A6A 100%)",
        }}
        className="py-16"
      >
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Protect Your Business?
          </h2>
          <p className="text-blue-100 mb-8">
            Join 10,000+ Indian SMEs who trust TradeShield for secure B2B
            payments
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button
                size="lg"
                style={{ backgroundColor: "#2FA84F" }}
                className="text-white"
              >
                Start Free Today
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Talk to Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
