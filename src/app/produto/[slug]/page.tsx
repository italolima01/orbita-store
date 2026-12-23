import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { getCatalog, getProductBySlug } from "@/lib/store/data";
import { bestSeller } from "@/lib/store/rules.mjs";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await getProductBySlug(slug);
  return { title: product ? `${product.name} · Órbita Store` : "Peça não encontrada · Órbita Store" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const catalog = await getCatalog();
  const product = catalog.products.find((item) => item.slug === slug);
  if (!product) notFound();
  const top = bestSeller(catalog.products);
  return (
    <>
      <ProductDetail product={product} isBestSeller={top?.id === product.id} />
      <p className="back-row">
        <Link href="/#vitrine">Voltar para a vitrine</Link>
      </p>
    </>
  );
}
