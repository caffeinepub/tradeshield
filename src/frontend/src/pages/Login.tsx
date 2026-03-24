import { Shield } from "lucide-react";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Login() {
  useEffect(() => {
    document.title = "Login - TradeShield";
  }, []);
  const { login, identity } = useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) navigate("/dashboard");
  }, [identity, navigate]);

  return (
    <div
      className="min-h-screen flex items-center justify-center py-16 px-4"
      style={{
        background: "linear-gradient(135deg, #F0F7FF 0%, #E8F8F0 100%)",
      }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: "linear-gradient(135deg, #0B3D66, #0C6A6A)" }}
          >
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold" style={{ color: "#0B3D66" }}>
            Welcome Back
          </h1>
          <p className="text-gray-500 mt-2">
            Login to your TradeShield account
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 mb-6">
          <Card
            className="border-2 border-gray-200 hover:border-[#1E73BE] cursor-pointer transition-all"
            onClick={login}
          >
            <CardContent className="p-6 text-center">
              <div className="text-3xl mb-2">👤</div>
              <h3 className="font-bold text-gray-800 mb-1">Login as Buyer</h3>
              <p className="text-sm text-gray-500">
                Protect your purchases with escrow
              </p>
            </CardContent>
          </Card>
          <Card
            className="border-2 border-gray-200 hover:border-[#2FA84F] cursor-pointer transition-all"
            onClick={login}
          >
            <CardContent className="p-6 text-center">
              <div className="text-3xl mb-2">🏪</div>
              <h3 className="font-bold text-gray-800 mb-1">
                Login as Supplier
              </h3>
              <p className="text-sm text-gray-500">
                Receive guaranteed payments on delivery
              </p>
            </CardContent>
          </Card>
        </div>

        <Button
          className="w-full text-white"
          style={{ backgroundColor: "#1E73BE" }}
          onClick={login}
          size="lg"
        >
          Continue with Internet Identity
        </Button>
        <p className="text-center text-sm text-gray-500 mt-4">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-medium"
            style={{ color: "#1E73BE" }}
          >
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
}
