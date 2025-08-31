const { products, warehouses } = require('./data');

let productData = [...products];

function statusOf(p) {
    const ratio = p.stock / p.demand;
    if (ratio < 0.5) return "Critical";
    if (ratio < 1) return "Low";
    return "Healthy";
}

const resolvers = {
    Query: {
        products: (_, { search, warehouse, offset = 0, limit = 10 }) => {
            let filtered = productData;

            if (search) {
                filtered = filtered.filter(p => 
                    [p.name, p.sku, p.id].some(x =>
                        x.toLowerCase().includes(search.toLowerCase())
                    )
                );
            }

            if (warehouse) {
                filtered = filtered.filter(p => p.warehouse === warehouse);
            }

            const total = filtered.length;
            const items = filtered.slice(offset, offset + limit);

            return {
                total,
                items
            };
        },
        warehouses: () => warehouses.map(w => ({
            id: w.code,
            name: w.name,
            city: w.city,
            country: w.country
        })),
        kpis: (_, { range }) => {
            const totalStock = productData.reduce((sum, p) => sum + p.stock, 0);
            const totalDemand = productData.reduce((sum, p) => sum + p.demand, 0);
            const fillRate = totalDemand > 0 ? totalStock / totalDemand : 0;
            
            return {
                totalStock,
                totalDemand,
                fillRate
            };
        }
    },

    Mutation: {
        updateDemand: (_, { productId, demand }) => {
            const product = productData.find(p => p.id === productId);
            if (!product) throw new Error("Product not found");
            product.demand = demand;
            return product;
        },
        transferStock: (_, { productId, toWarehouse, quantity }) => {
            const product = productData.find(p => p.id === productId);
            if (!product) throw new Error("Product not found");
            if (product.stock < quantity) throw new Error("Insufficient stock");

            product.stock -= quantity;

            let target = productData.find(
                p => p.sku === product.sku && p.warehouse === toWarehouse
            );
            if (!target) {
                target = { 
                    ...product, 
                    id: `p${productData.length + 1}`, 
                    warehouse: toWarehouse, 
                    stock: 0 
                };
                productData.push(target);
            }
            target.stock += quantity;
            return product;
        }
    }
};

module.exports = { resolvers };