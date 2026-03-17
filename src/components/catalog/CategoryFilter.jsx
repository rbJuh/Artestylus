import React from "react";
import { Button } from "@/components/ui/button";

const categories = [
  { value: "all", label: "Todos" },
  { value: "vestidos", label: "Vestidos" },
  { value: "blusas", label: "Blusas" },
  { value: "calças", label: "Calças" },
  { value: "saias", label: "Saias" },
  { value: "jaquetas", label: "Jaquetas" },
  { value: "acessórios", label: "Acessórios" },
  { value: "outros", label: "Outros" },
];

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((cat) => (
        <Button
          key={cat.value}
          variant={active === cat.value ? "default" : "outline"}
          size="sm"
          onClick={() => onChange(cat.value)}
          className="whitespace-nowrap rounded-full text-xs font-medium"
        >
          {cat.label}
        </Button>
      ))}
    </div>
  );
}