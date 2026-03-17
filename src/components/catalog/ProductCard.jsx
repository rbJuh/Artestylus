import React from "react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Package, ShoppingBag } from "lucide-react";

const conditionLabels = {
  novo: "Novo",
  seminovo: "Seminovo",
  usado: "Usado",
};

const categoryLabels = {
  vestidos: "Vestidos",
  blusas: "Blusas",
  calças: "Calças",
  saias: "Saias",
  jaquetas: "Jaquetas",
  acessórios: "Acessórios",
  outros: "Outros",
};

export default function ProductCard({ product }) {
  const isOutOfStock = !product.in_stock;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-secondary">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
              isOutOfStock ? "opacity-50 grayscale" : ""
            }`}
          />
        ) : (
          <div className={`w-full h-full flex items-center justify-center ${isOutOfStock ? "opacity-40" : ""}`}>
            <ShoppingBag className="w-16 h-16 text-muted-foreground/30" />
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-[2px]">
            <Badge variant="secondary" className="text-sm px-4 py-1.5 bg-foreground/80 text-background font-medium">
              Esgotado
            </Badge>
          </div>
        )}

        {product.condition && !isOutOfStock && (
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm text-xs font-medium">
              {conditionLabels[product.condition] || product.condition}
            </Badge>
          </div>
        )}

        {product.category && !isOutOfStock && (
          <div className="absolute top-3 right-3">
            <Badge className="bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs">
              {categoryLabels[product.category] || product.category}
            </Badge>
          </div>
        )}
      </div>

      <div className="mt-4 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-foreground leading-tight">{product.name}</h3>
          <span className="font-display text-lg font-semibold text-primary whitespace-nowrap">
            R$ {product.price?.toFixed(2)}
          </span>
        </div>
        {product.size && (
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Package className="w-3 h-3" /> Tam: {product.size}
          </p>
        )}
        {product.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 pt-1">{product.description}</p>
        )}
      </div>
    </motion.div>
  );
}