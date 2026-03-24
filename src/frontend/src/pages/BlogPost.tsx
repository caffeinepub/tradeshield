import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { useActor } from "../hooks/useActor";

const sampleContent: Record<
  string,
  {
    title: string;
    content: string;
    author: string;
    category: string;
    date: number;
  }
> = {
  "escrow-payments-protect-indian-smes": {
    title: "How Escrow Payments Protect Indian SMEs from Fraud",
    content: `Payment fraud costs Indian SMEs thousands of crores every year. Whether it's advance payment scams, fake suppliers, or delivery fraud, small and medium businesses bear the brunt of these losses.

What is Escrow? An escrow is a financial arrangement where a neutral third party holds funds until agreed conditions are met. In B2B trade, this means your payment is secure until the supplier delivers exactly what was promised.

How TradeShield Escrow Works: When you make a payment through TradeShield, your funds go into a regulated escrow account. The supplier receives nothing until you confirm delivery. This eliminates advance payment risk completely.

Real Impact on Indian SMEs: Our customers have collectively saved over ₹50 crore in potential fraud losses. Businesses in textiles, electronics, agriculture, and manufacturing use TradeShield to trade safely across India.`,
    author: "TradeShield Team",
    category: "B2B Payments",
    date: Date.now(),
  },
  "signs-of-fraudulent-supplier": {
    title: "5 Warning Signs of a Fraudulent Supplier",
    content: `In India's B2B marketplace, fraudulent suppliers are unfortunately common. Here are 5 red flags to watch for:

1. Demands 100% Advance Payment - Legitimate suppliers offer credit terms or accept escrow. Insisting on full advance payment upfront is a major red flag.

2. No GST Registration - Any legitimate business with turnover above the threshold must be GST registered. Always verify the GSTIN on the government portal.

3. Vague Contact Information - No physical address, only a mobile number, or a Gmail/Yahoo email instead of a business domain are warning signs.

4. Prices Too Good to Be True - If the price is 30-40% below market rate, be suspicious. Fraudsters attract buyers with unrealistic pricing.

5. Refuses Third-Party Verification - A genuine supplier will welcome TradeShield escrow or other verification. Refusal to use escrow should raise immediate concerns.`,
    author: "TradeShield Team",
    category: "Tips",
    date: Date.now() - 7 * 24 * 3600 * 1000,
  },
  "trade-finance-for-exporters": {
    title: "Understanding Trade Finance for Indian Exporters",
    content: `India's export sector is one of the largest in the world. Understanding trade finance can help exporters grow faster and safer.

Key Trade Finance Instruments: Exporters have access to several tools: Letters of Credit (LC), Escrow accounts, Invoice financing, and Export credit guarantees through ECGC.

Why Escrow is Best for SME Exporters: While LCs are complex and expensive, escrow solutions like TradeShield offer the same protection at a fraction of the cost, making them ideal for SME exporters.

Getting Started: TradeShield supports exporters with multi-currency escrow, document verification, and dispute resolution that works across borders.`,
    author: "TradeShield Team",
    category: "Trade Finance",
    date: Date.now() - 14 * 24 * 3600 * 1000,
  },
};

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>() as { slug: string };
  const { actor } = useActor();
  const { data: posts } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: () => actor?.getAllBlogPosts() ?? Promise.resolve([]),
    enabled: !!actor,
  });

  const backendPost = posts?.find((p) => p.slug === slug);
  const fallback = sampleContent[slug];

  const title = backendPost?.title ?? fallback?.title ?? "Post Not Found";
  const content = backendPost?.content ?? fallback?.content ?? "";
  const author = backendPost?.author ?? fallback?.author ?? "";
  const category = backendPost?.category ?? fallback?.category ?? "";
  const date = fallback?.date ?? Date.now();

  useEffect(() => {
    document.title = `${title} - TradeShield Blog`;
  }, [title]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link
        to="/blog"
        className="flex items-center gap-2 text-sm mb-8"
        style={{ color: "#1E73BE" }}
      >
        <ArrowLeft className="w-4 h-4" /> Back to Blog
      </Link>
      <Badge className="mb-4" style={{ backgroundColor: "#1E73BE" }}>
        <span className="text-white">
          {typeof category === "string" ? category : String(category)}
        </span>
      </Badge>
      <h1 className="text-3xl font-bold text-gray-800 mb-4">{title}</h1>
      <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
        <span>By {author}</span>
        <span>
          {new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
      </div>
      <div className="prose prose-lg max-w-none text-gray-600 whitespace-pre-line">
        {content}
      </div>
    </div>
  );
}
