import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { ShoppingBag } from "lucide-react";
import CatalogHeader from "@/components/catalog/CatalogHeader";
import CategoryFilter from "@/components/catalog/CategoryFilter";
import ProductCard from "@/components/catalog/ProductCard";

export default function Catalog() {
  const [category, setCategory] = useState("all");

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => base44.entities.Product.list("-created_date"),
  });

  const filtered = category === "all"
    ? products
    : products.filter((p) => p.category === category);

  const inStock = filtered.filter((p) => p.in_stock !== false);
  const outOfStock = filtered.filter((p) => p.in_stock === false);
  const displayProducts = [...inStock, ...outOfStock];

  return (
    <div className="min-h-screen bg-background">
      <CatalogHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero */}
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
            Coleção exclusiva
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground mb-4">
            Peças Selecionadas
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto text-sm sm:text-base">
            Encontre peças únicas e especiais, selecionadas com carinho para você.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <CategoryFilter active={category} onChange={setCategory} />
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[3/4] rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : displayProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <ShoppingBag className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">Nenhuma peça encontrada nessa categoria.</p>
          </div>
        )}

        {/* Count */}
        {!isLoading && displayProducts.length > 0 && (
          <p className="text-center text-xs text-muted-foreground mt-10">
            {inStock.length} peça{inStock.length !== 1 ? "s" : ""} disponíve{inStock.length !== 1 ? "is" : "l"}
            {outOfStock.length > 0 && ` · ${outOfStock.length} esgotada${outOfStock.length !== 1 ? "s" : ""}`}
          </p>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/60 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p className="font-display text-lg text-foreground mb-1">Meu Closet</p>
          <p className="text-xs text-muted-foreground">Peças únicas com muito estilo</p>
        </div>
      </footer>
    </div>
  );
}