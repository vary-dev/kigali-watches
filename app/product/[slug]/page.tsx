import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ProductView from "@/components/ProductView";
import Reveal from "@/components/Reveal";
import { getProductBySlug, getRelatedProducts, products } from "@/data/products";

interface ProductPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Watch not found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 3);

  return (
    <>
      <main>
        <ProductView product={product} />

        {related.length > 0 && (
          <section className="mx-auto max-w-[1680px] border-t border-line/60 px-6 pb-24 pt-16 lg:px-16">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-neon" />
                <p className="eyebrow text-muted">Keep exploring</p>
              </div>
              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tighter text-white sm:text-4xl">
                You may also like<span className="text-neon">.</span>
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((item, i) => (
                <ProductCard key={item.id} product={item} index={i} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
