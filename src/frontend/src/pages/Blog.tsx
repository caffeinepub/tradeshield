import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { useActor } from "../hooks/useActor";

const samplePosts = [
  {
    id: BigInt(1),
    title: "How Escrow Payments Protect Indian SMEs from Fraud",
    slug: "escrow-payments-protect-indian-smes",
    summary:
      "Discover how escrow payment systems are revolutionizing B2B trade in India by eliminating advance payment risks and protecting small businesses.",
    category: "b2bPayments",
    author: "TradeShield Team",
    publishedAt: BigInt(Date.now() * 1_000_000),
    content: "",
  },
  {
    id: BigInt(2),
    title: "5 Warning Signs of a Fraudulent Supplier",
    slug: "signs-of-fraudulent-supplier",
    summary:
      "Before sending any advance payment, watch out for these 5 red flags that indicate a supplier may be fraudulent. Protect your business today.",
    category: "tips",
    author: "TradeShield Team",
    publishedAt: BigInt((Date.now() - 7 * 24 * 3600 * 1000) * 1_000_000),
    content: "",
  },
  {
    id: BigInt(3),
    title: "Understanding Trade Finance for Indian Exporters",
    slug: "trade-finance-for-exporters",
    summary:
      "A comprehensive guide to trade finance instruments available to Indian exporters, including escrow, LC, and invoice financing options.",
    category: "tradeFinance",
    author: "TradeShield Team",
    publishedAt: BigInt((Date.now() - 14 * 24 * 3600 * 1000) * 1_000_000),
    content: "",
  },
];

const categoryLabels: Record<string, string> = {
  b2bPayments: "B2B Payments",
  tips: "Tips & Tricks",
  tradeFinance: "Trade Finance",
  industryNews: "Industry News",
};

const categoryColors: Record<string, string> = {
  b2bPayments: "#1E73BE",
  tips: "#2FA84F",
  tradeFinance: "#0C6A6A",
  industryNews: "#6D28D9",
};

export default function Blog() {
  useEffect(() => {
    document.title = "Blog - TradeShield | Safe Trading & B2B Payments";
  }, []);
  const { actor } = useActor();
  const { data: posts } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: () => actor?.getAllBlogPosts() ?? Promise.resolve([]),
    enabled: !!actor,
  });

  const displayPosts = posts && posts.length > 0 ? posts : samplePosts;

  return (
    <div>
      <div
        style={{
          background: "linear-gradient(135deg, #0B3D66 0%, #0C6A6A 100%)",
        }}
        className="py-16 text-center"
      >
        <h1 className="text-4xl font-bold text-white mb-3">TradeShield Blog</h1>
        <p className="text-blue-100 text-lg">
          Insights on safe trading, fraud prevention, and B2B payments in India
        </p>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayPosts.map((post) => (
            <Card
              key={post.id.toString()}
              className="border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge
                    style={{
                      backgroundColor:
                        categoryColors[post.category] ?? "#1E73BE",
                    }}
                    className="text-white text-xs"
                  >
                    {categoryLabels[post.category] ?? post.category}
                  </Badge>
                  <span className="text-xs text-gray-400">
                    {new Date(
                      Number(post.publishedAt) / 1_000_000,
                    ).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <h3 className="font-bold text-gray-800 mb-2 leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  {post.summary}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    By {post.author}
                  </span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="flex items-center gap-1 text-sm font-medium"
                    style={{ color: "#1E73BE" }}
                  >
                    Read More <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
