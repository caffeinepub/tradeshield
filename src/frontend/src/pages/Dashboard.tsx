import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Shield, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const statusColors: Record<string, string> = {
  pending: "#F59E0B",
  approved: "#2FA84F",
  completed: "#0C6A6A",
  inReview: "#1E73BE",
  declined: "#EF4444",
  canceled: "#6B7280",
};

export default function Dashboard() {
  useEffect(() => {
    document.title = "Dashboard - TradeShield";
  }, []);
  const { identity, clear } = useInternetIdentity();
  const { actor } = useActor();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [newTxn, setNewTxn] = useState({
    supplierName: "",
    supplierEmail: "",
    amount: "",
    currency: "INR",
    description: "",
  });

  useEffect(() => {
    if (!identity) navigate("/login");
  }, [identity, navigate]);

  const { data: profile } = useQuery({
    queryKey: ["profile"],
    queryFn: () => actor?.getCallerUserProfile() ?? Promise.resolve(null),
    enabled: !!actor,
  });

  const { data: inquiries } = useQuery({
    queryKey: ["inquiries"],
    queryFn: () => actor?.getAllTransactionInquiries() ?? Promise.resolve([]),
    enabled: !!actor,
  });

  const createMutation = useMutation({
    mutationFn: () => {
      if (!actor || !identity) throw new Error("Not authenticated");
      return actor.createTransactionInquiry(
        profile?.companyName ?? "My Company",
        "",
        newTxn.supplierName,
        newTxn.supplierEmail,
        BigInt(Math.round(Number.parseFloat(newTxn.amount) * 100)),
        newTxn.currency,
        newTxn.description,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
      setShowForm(false);
      setNewTxn({
        supplierName: "",
        supplierEmail: "",
        amount: "",
        currency: "INR",
        description: "",
      });
    },
  });

  if (!identity) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #0B3D66 0%, #0C6A6A 100%)",
        }}
        className="py-8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">
                {profile?.companyName ?? "My Dashboard"}
              </h1>
              <p className="text-blue-200 text-sm">TradeShield Account</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-white text-white hover:bg-white/10"
            onClick={clear}
          >
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            {
              label: "Total Transactions",
              value: inquiries?.length ?? 0,
              color: "#1E73BE",
            },
            {
              label: "Pending",
              value:
                inquiries?.filter((i) => i.status === "pending").length ?? 0,
              color: "#F59E0B",
            },
            {
              label: "Completed",
              value:
                inquiries?.filter((i) => i.status === "completed").length ?? 0,
              color: "#2FA84F",
            },
          ].map((s) => (
            <Card key={s.label} className="border border-gray-100">
              <CardContent className="p-5">
                <div
                  className="text-2xl font-extrabold mb-1"
                  style={{ color: s.color }}
                >
                  {s.value}
                </div>
                <div className="text-sm text-gray-500">{s.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Transactions */}
        <Card className="border border-gray-100 mb-6">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-lg" style={{ color: "#0B3D66" }}>
              Transaction Inquiries
            </CardTitle>
            <Button
              size="sm"
              style={{ backgroundColor: "#2FA84F" }}
              className="text-white"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? (
                <>
                  <X className="w-4 h-4 mr-1" />
                  Cancel
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-1" />
                  New Transaction
                </>
              )}
            </Button>
          </CardHeader>
          <CardContent>
            {showForm && (
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="font-bold text-gray-800 mb-4">
                  Create New Transaction Inquiry
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Supplier Name</Label>
                    <Input
                      placeholder="Company name"
                      value={newTxn.supplierName}
                      onChange={(e) =>
                        setNewTxn({ ...newTxn, supplierName: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label>Supplier Email</Label>
                    <Input
                      type="email"
                      placeholder="supplier@company.com"
                      value={newTxn.supplierEmail}
                      onChange={(e) =>
                        setNewTxn({ ...newTxn, supplierEmail: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label>Amount (₹)</Label>
                    <Input
                      type="number"
                      placeholder="50000"
                      value={newTxn.amount}
                      onChange={(e) =>
                        setNewTxn({ ...newTxn, amount: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label>Currency</Label>
                    <Input
                      value={newTxn.currency}
                      onChange={(e) =>
                        setNewTxn({ ...newTxn, currency: e.target.value })
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Describe goods/services..."
                      value={newTxn.description}
                      onChange={(e) =>
                        setNewTxn({ ...newTxn, description: e.target.value })
                      }
                    />
                  </div>
                </div>
                <Button
                  className="mt-4 text-white"
                  style={{ backgroundColor: "#1E73BE" }}
                  onClick={() => createMutation.mutate()}
                  disabled={createMutation.isPending}
                >
                  {createMutation.isPending ? "Creating..." : "Create Inquiry"}
                </Button>
              </div>
            )}

            {!inquiries || inquiries.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Shield className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>
                  No transactions yet. Create your first secure transaction
                  above.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id.toString()}
                    className="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-100"
                  >
                    <div>
                      <div className="font-medium text-gray-800">
                        {inq.supplierName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {inq.description.substring(0, 60)}
                        {inq.description.length > 60 ? "..." : ""}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="font-bold" style={{ color: "#0B3D66" }}>
                        ₹{(Number(inq.amount) / 100).toLocaleString("en-IN")}
                      </div>
                      <Badge
                        style={{
                          backgroundColor:
                            statusColors[inq.status] ?? "#6B7280",
                        }}
                        className="text-white capitalize"
                      >
                        {inq.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
