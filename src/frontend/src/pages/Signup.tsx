import { CheckCircle, Shield } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Signup() {
  useEffect(() => {
    document.title = "Sign Up - TradeShield";
  }, []);
  const { login, identity } = useInternetIdentity();
  const { actor } = useActor();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<"buyer" | "supplier" | null>(
    null,
  );

  useEffect(() => {
    if (identity && actor && selectedRole) {
      actor
        .saveCallerUserProfile({
          companyName: `${selectedRole === "buyer" ? "Buyer" : "Supplier"} Account`,
          email: "",
          phone: "",
        })
        .then(() => navigate("/dashboard"))
        .catch(() => navigate("/dashboard"));
    } else if (identity) {
      navigate("/dashboard");
    }
  }, [identity, actor, selectedRole, navigate]);

  const handleSignup = (role: "buyer" | "supplier") => {
    setSelectedRole(role);
    login();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center py-16 px-4"
      style={{
        background: "linear-gradient(135deg, #F0F7FF 0%, #E8F8F0 100%)",
      }}
    >
      <div className="w-full max-w-xl">
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: "linear-gradient(135deg, #0B3D66, #0C6A6A)" }}
          >
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold" style={{ color: "#0B3D66" }}>
            Create Your Account
          </h1>
          <p className="text-gray-500 mt-2">
            Choose your account type to get started
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <Card
            className={`border-2 cursor-pointer transition-all hover:shadow-md ${selectedRole === "buyer" ? "border-[#1E73BE] shadow-md" : "border-gray-200"}`}
            onClick={() => setSelectedRole("buyer")}
          >
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">👤</div>
              <h3 className="font-bold text-gray-800 mb-2">I'm a Buyer</h3>
              <p className="text-sm text-gray-500 mb-3">
                Protect your payments, buy from verified suppliers
              </p>
              <ul className="text-xs text-gray-500 space-y-1 text-left">
                {[
                  "Escrow protection",
                  "Verified suppliers",
                  "Easy refunds",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card
            className={`border-2 cursor-pointer transition-all hover:shadow-md ${selectedRole === "supplier" ? "border-[#2FA84F] shadow-md" : "border-gray-200"}`}
            onClick={() => setSelectedRole("supplier")}
          >
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">🏪</div>
              <h3 className="font-bold text-gray-800 mb-2">I'm a Supplier</h3>
              <p className="text-sm text-gray-500 mb-3">
                Get guaranteed payment on every delivery
              </p>
              <ul className="text-xs text-gray-500 space-y-1 text-left">
                {[
                  "Payment on delivery",
                  "Build trust with buyers",
                  "Fast transfers",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Button
          className="w-full text-white"
          style={{ backgroundColor: selectedRole ? "#2FA84F" : "#9CA3AF" }}
          onClick={() => (selectedRole ? handleSignup(selectedRole) : null)}
          size="lg"
          disabled={!selectedRole}
        >
          {selectedRole
            ? `Continue as ${selectedRole === "buyer" ? "Buyer" : "Supplier"}`
            : "Select your account type"}
        </Button>
        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium"
            style={{ color: "#1E73BE" }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
