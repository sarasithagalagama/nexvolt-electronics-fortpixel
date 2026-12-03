import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { CatalogueBrowser } from "@/components/shop/CatalogueBrowser";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { PRODUCTS } from "@/data/products";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) return { title: "Collection Not Found" };
  return { title: col.name, description: col.description };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) notFound();

  const colProducts = PRODUCTS.filter((p) => col.productIds.includes(p.id));

  return (
    <Container>
      <CatalogueBrowser
        title={col.name}
        description={col.description}
        initialProducts={colProducts}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Collections", href: "/collections" },
          { label: col.name },
        ]}
      />
    </Container>
  );
}
