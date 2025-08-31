import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
  query Products($search: String, $warehouse: String, $offset: Int, $limit: Int) {
    products(search: $search, warehouse: $warehouse, offset: $offset, limit: $limit) {
      total
      items {
        id
        name
        sku
        warehouse
        stock
        demand
      }
    }
    warehouses {
      id
      name
    }
    kpis(range: 30) {
      totalStock
      totalDemand
      fillRate
    }
  }
`;

export const UPDATE_DEMAND = gql`
  mutation UpdateDemand($productId: ID!, $demand: Int!) {
    updateDemand(productId: $productId, demand: $demand) {
      id
      demand
    }
  }
`;

export const TRANSFER_STOCK = gql`
  mutation TransferStock($productId: ID!, $toWarehouse: ID!, $quantity: Int!) {
    transferStock(productId: $productId, toWarehouse: $toWarehouse, quantity: $quantity) {
      id
      stock
      warehouse
    }
  }
`; 