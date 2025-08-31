import React, { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_PRODUCTS, UPDATE_DEMAND, TRANSFER_STOCK } from "./graphql/queries.ts";
import { ProductsData, Product } from "./types/index.ts";
import { KPICards, Chart, Filters, ProductTable, ProductDrawer } from "./components/index.ts";

export default function App() {
  const [search, setSearch] = useState("");
  const [warehouse, setWarehouse] = useState("");
  const [offset, setOffset] = useState(0);
  const [drawerProduct, setDrawerProduct] = useState<Product | null>(null);
  const limit = 5;

  const { loading, error, data, refetch } = useQuery<ProductsData>(GET_PRODUCTS, {
    variables: { search, warehouse, offset, limit },
  });

  const [updateDemand] = useMutation(UPDATE_DEMAND, { onCompleted: () => refetch() });
  const [transferStock] = useMutation(TRANSFER_STOCK, { onCompleted: () => refetch() });

  if (loading) return <p className="p-4">Loading...</p>;
  if (error) return <p className="p-4 text-red-500">Error: {error.message}</p>;

  const { products, warehouses, kpis } = data!;

  const handleUpdateDemand = (productId: string, demand: number) => {
    updateDemand({
      variables: { productId, demand },
    });
  };

  const handleTransferStock = (productId: string, toWarehouse: string, quantity: number) => {
    transferStock({
      variables: {
        productId,
        toWarehouse,
        quantity,
      },
    });
  };

  const handleProductSelect = (product: Product) => {
    setDrawerProduct(product);
  };

  const handleApplyFilters = () => {
    refetch({ search, warehouse, offset: 0, limit });
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">SupplySight Dashboard</h1>

      <KPICards kpis={kpis} />
      <Chart kpis={kpis} />

      <Filters
        search={search}
        warehouse={warehouse}
        warehouses={warehouses}
        onSearchChange={setSearch}
        onWarehouseChange={setWarehouse}
        onApplyFilters={handleApplyFilters}
      />

      <ProductTable
        products={products.items}
        total={products.total}
        offset={offset}
        limit={limit}
        onOffsetChange={setOffset}
        onProductSelect={handleProductSelect}
      />

      <ProductDrawer
        product={drawerProduct}
        warehouses={warehouses}
        onClose={() => setDrawerProduct(null)}
        onUpdateDemand={handleUpdateDemand}
        onTransferStock={handleTransferStock}
      />
    </div>
  );
}
