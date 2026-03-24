import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { useActor } from "../hooks/useActor";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact TradeShield - Get in Touch";
  }, []);
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setStatus("loading");
    try {
      await actor.submitContactForm(
        form.name,
        form.email,
        form.phone,
        form.message,
      );
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div>
      <div
        style={{
          background: "linear-gradient(135deg, #0B3D66 0%, #0C6A6A 100%)",
        }}
        className="py-16 text-center"
      >
        <h1 className="text-4xl font-bold text-white mb-3">Contact Us</h1>
        <p className="text-blue-100 text-lg">
          We're here to help. Reach out anytime.
        </p>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Send us a message
              </h2>
              {status === "success" ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-3">✅</div>
                  <h3 className="font-bold text-gray-800 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-500 text-sm">
                    We'll get back to you within 24 hours.
                  </p>
                  <Button
                    className="mt-4"
                    variant="outline"
                    onClick={() => setStatus("idle")}
                  >
                    Send Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Rajesh Kumar"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="rajesh@company.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="How can we help you?"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      required
                    />
                  </div>
                  {status === "error" && (
                    <p className="text-sm text-red-500">
                      Failed to send message. Please try again.
                    </p>
                  )}
                  <Button
                    type="submit"
                    className="w-full"
                    style={{ backgroundColor: "#1E73BE" }}
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" /> Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Get in touch
            </h2>
            <div className="space-y-6">
              {[
                {
                  icon: <Phone className="w-5 h-5" />,
                  label: "Phone",
                  value: "+91 98765 43210",
                  href: "tel:+919876543210",
                  color: "#1E73BE",
                },
                {
                  icon: <Mail className="w-5 h-5" />,
                  label: "Email",
                  value: "support@tradeshield.in",
                  href: "mailto:support@tradeshield.in",
                  color: "#0C6A6A",
                },
                {
                  icon: <MapPin className="w-5 h-5" />,
                  label: "Address",
                  value:
                    "Level 5, Indiabulls Finance Centre, Prabhadevi, Mumbai 400025",
                  href: undefined,
                  color: "#2FA84F",
                },
              ].map((c) => (
                <div key={c.label} className="flex gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-white"
                    style={{ backgroundColor: c.color }}
                  >
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      {c.label}
                    </div>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="text-gray-700 hover:underline"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <span className="text-gray-700">{c.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-8 p-6 rounded-xl"
              style={{
                backgroundColor: "#F0FFF4",
                border: "1px solid #BBF7D0",
              }}
            >
              <h3 className="font-bold text-gray-800 mb-2">Chat on WhatsApp</h3>
              <p className="text-sm text-gray-600 mb-4">
                Get instant support from our team on WhatsApp. Available
                Mon-Sat, 9AM-7PM IST.
              </p>
              <a
                href="https://wa.me/919876543210?text=Hi%20TradeShield%2C%20I%20need%20help."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  style={{ backgroundColor: "#25D366" }}
                  className="text-white"
                >
                  Open WhatsApp Chat
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
