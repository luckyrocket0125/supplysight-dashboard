const gql = require('apollo-server-express').gql;

const typeDefs = gql`
  type Warehouse {
    id: ID!
    name: String!
    city: String!
    country: String!
  }

  type Product {
    id: ID!
    name: String!
    sku: String!
    warehouse: String!
    stock: Int!
    demand: Int!
  }

  type ProductsResponse {
    total: Int!
    items: [Product!]!
  }
    
  type KPI {
    totalStock: Int!
    totalDemand: Int!
    fillRate: Float!
  }

  type Query {
    products(search: String, warehouse: String, offset: Int, limit: Int): ProductsResponse!
    warehouses: [Warehouse!]!
    kpis(range: Int!): KPI!
  }

  type Mutation {
    updateDemand(productId: ID!, demand: Int!): Product!
    transferStock(productId: ID!, toWarehouse: ID!, quantity: Int!): Product!
  }`;

module.exports = { typeDefs };