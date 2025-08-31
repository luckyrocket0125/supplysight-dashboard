# SupplySight Dashboard - Client

A React-based supply chain management dashboard with GraphQL integration.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Chart.tsx       # Data visualization component
│   ├── Filters.tsx     # Search and filter controls
│   ├── KPICards.tsx    # Key Performance Indicator cards
│   ├── ProductDrawer.tsx # Product details sidebar
│   ├── ProductTable.tsx # Product listing table
│   └── index.ts        # Component exports
├── graphql/            # GraphQL queries and mutations
│   └── queries.ts      # All GraphQL operations
├── types/              # TypeScript type definitions
│   └── index.ts        # Application types and interfaces
├── utils/              # Utility functions
│   └── helpers.ts      # Helper functions for calculations
├── App.tsx             # Main application component
└── index.tsx           # Application entry point
```

## Key Features

- **Modular Architecture**: Components are separated by responsibility
- **Type Safety**: Full TypeScript support with proper interfaces
- **GraphQL Integration**: Centralized query management
- **Reusable Components**: Each UI element is a separate, reusable component
- **Utility Functions**: Common calculations and formatting functions

## Components

### KPICards
Displays key performance indicators (Total Stock, Total Demand, Fill Rate)

### Chart
Visualizes stock vs demand data using Recharts

### Filters
Provides search and warehouse filtering functionality

### ProductTable
Displays products with pagination and status indicators

### ProductDrawer
Sidebar for updating product demand and transferring stock

## Development

```bash
npm install
npm start
```

The application will run on `http://localhost:3000` and connect to the GraphQL server on `http://localhost:4000`.
