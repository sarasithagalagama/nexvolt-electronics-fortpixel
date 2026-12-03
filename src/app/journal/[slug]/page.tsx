import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JOURNAL_ARTICLES, getArticleBySlug } from "@/data/journal";
import { getProductById } from "@/data/products";
import { SafeImage } from "@/components/ui/SafeImage";
import { ProductCard } from "@/components/products/ProductCard";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return { title: article.title, description: article.excerpt };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedProducts = article.relatedProductIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <Container className="py-10 lg:py-16 space-y-12">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          href="/journal"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9CA3AF] hover:text-[#FF6B00]"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Journal
        </Link>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
            <span>{article.category}</span>
            <span className="text-[#9CA3AF]">&middot; {article.readTime}</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA]">
            {article.title}
          </h1>
          <p className="text-base text-[#B8BFC8]">{article.excerpt}</p>
        </div>

        <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#15181D] border border-[#2A2E35]">
          <SafeImage
            src={article.coverImage}
            alt={article.title}
            fallbackLabel={article.title}
            priority
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-5 text-base text-[#B8BFC8] leading-relaxed">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="pt-8 border-t border-[#1E2229] space-y-5">
          <h2 className="font-display font-bold text-2xl text-[#F7F8FA]">
            Featured in This Guide
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
