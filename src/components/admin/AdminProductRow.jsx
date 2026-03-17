import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Pencil, Trash2, ShoppingBag } from "lucide-react";
import { base44 } from "@/api/base44Client";

const categoryLabels = {
  vestidos: "Vestidos",
  blusas: "Blusas",
  calças: "Calças",
  saias: "Saias",
  jaquetas: "Jaquetas",
  acessórios: "Acessórios",
  outros: "Outros",
};

export default function AdminProductRow({ product, onEdit, onRefresh }) {
  const handleStockToggle = async (checked) => {
    await base44.entities.Product.update(product.id, { in_stock: checked });
    onRefresh();
  };

  const handleDelete = async () => {
    if (window.confirm(`Tem certeza que deseja excluir "${product.name}"?`)) {
      await base44.entities.Product.delete(product.id);
      onRefresh();
    }
  };

  return (
    <div className="flex items-center gap-4 p-4 border border-border rounded-xl hover:bg-accent/40 transition-colors">
      <div className="w-14 h-14 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-muted-foreground/40" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-sm truncate">{product.name}</h3>
          {product.category && (
            <Badge variant="outline" className="text-[10px] hidden sm:inline-flex">
              {categoryLabels[product.category] || product.category}
            </Badge>
          )}
        </div>
        <p className="text-sm text-primary font-display font-semibold">
          R$ {product.price?.toFixed(2)}
        </p>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Switch checked={product.in_stock} onCheckedChange={handleStockToggle} />
          <span className="text-xs text-muted-foreground hidden sm:inline w-16">
            {product.in_stock ? "Disponível" : "Esgotado"}
          </span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => onEdit(product)} className="h-8 w-8">
          <Pencil className="w-3.5 h-3.5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={handleDelete} className="h-8 w-8 text-destructive hover:text-destructive">
          <Trash2 className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
}