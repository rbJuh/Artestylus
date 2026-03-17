import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";
import { Plus, ArrowLeft, ShoppingBag, Package, PackageX } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import AdminProductRow from "@/components/admin/AdminProductRow";
import ProductForm from "@/components/admin/ProductForm";

export default function Admin() {
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const queryClient = useQueryClient();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => base44.entities.Product.list("-created_date"),
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["products"] });
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleNewProduct = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const inStock = products.filter((p) => p.in_stock !== false).length;
  const outOfStock = products.filter((p) => p.in_stock === false).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/60 bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Link to="/Catalog">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
              <h1 className="font-display text-xl font-semibold">Gerenciar Peças</h1>
            </div>
            <Button onClick={handleNewProduct} size="sm">
              <Plus className="w-4 h-4 mr-1" /> Nova Peça
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <ShoppingBag className="w-5 h-5 mx-auto text-muted-foreground mb-1" />
              <p className="text-2xl font-display font-bold">{products.length}</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Package className="w-5 h-5 mx-auto text-primary mb-1" />
              <p className="text-2xl font-display font-bold text-primary">{inStock}</p>
              <p className="text-xs text-muted-foreground">Disponíveis</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <PackageX className="w-5 h-5 mx-auto text-destructive mb-1" />
              <p className="text-2xl font-display font-bold text-destructive">{outOfStock}</p>
              <p className="text-xs text-muted-foreground">Esgotadas</p>
            </CardContent>
          </Card>
        </div>

        {/* Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="text-lg">
                    {editingProduct ? "Editar Peça" : "Nova Peça"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ProductForm
                    product={editingProduct}
                    onSave={refresh}
                    onCancel={() => { setShowForm(false); setEditingProduct(null); }}
                  />
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product List */}
        <div className="space-y-3">
          {isLoading ? (
            Array(5).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))
          ) : products.length > 0 ? (
            products.map((product) => (
              <AdminProductRow
                key={product.id}
                product={product}
                onEdit={handleEdit}
                onRefresh={refresh}
              />
            ))
          ) : (
            <div className="text-center py-16">
              <ShoppingBag className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Nenhuma peça cadastrada ainda.</p>
              <Button onClick={handleNewProduct}>
                <Plus className="w-4 h-4 mr-1" /> Adicionar primeira peça
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}