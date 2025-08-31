# SupplySight Dashboard

A modern supply chain analytics dashboard built with React, TypeScript, and GraphQL. Monitor inventory levels, track supplier performance, and visualize supply chain metrics in real-time.

![SupplySight Dashboard](https://img.shields.io/badge/React-18.0.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-blue)
![GraphQL](https://img.shields.io/badge/GraphQL-16.0.0-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0.0-38B2AC)

## 🚀 Features

- **Real-time Analytics**: Live updates of supply chain metrics
- **Interactive Charts**: Visualize inventory levels, supplier performance, and trends
- **Advanced Filtering**: Filter data by date range, supplier, product category, and more
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Product Management**: Detailed product information with stock levels and supplier details
- **KPI Dashboard**: Key performance indicators at a glance

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v8 or higher)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/luckyrocket0125/supplysight-dashboard.git
   cd supplysight-dashboard
   ```

2. **Install dependencies for both client and server**
   ```bash
   # Install client dependencies
   cd client
   npm install

   # Install server dependencies
   cd ../server
   npm install
   ```

## 🚀 Running the Application

### Development Mode

1. **Start the GraphQL server**
   ```bash
   cd server
   npm start
   ```
   The server will run on `http://localhost:4000`

2. **Start the React client** (in a new terminal)
   ```bash
   cd client
   npm start
   ```
   The client will run on `http://localhost:3000`

3. **Open your browser**
   Navigate to `http://localhost:3000` to view the dashboard

## 📁 Project Structure

```
supplysight-dashboard/
├── client/                 # React frontend application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Chart.tsx
│   │   │   ├── Filters.tsx
│   │   │   ├── KPICards.tsx
│   │   │   ├── ProductDrawer.tsx
│   │   │   └── ProductTable.tsx
│   │   ├── graphql/       # GraphQL queries and mutations
│   │   ├── types/         # TypeScript type definitions
│   │   └── utils/         # Utility functions
│   ├── package.json
│   └── tailwind.config.js
├── server/                # GraphQL backend server
│   ├── src/
│   │   ├── data.js        # Mock data
│   │   ├── index.js       # Server entry point
│   │   ├── resolvers.js   # GraphQL resolvers
│   │   └── schema.js      # GraphQL schema
│   └── package.json
├── README.md
└── NOTES.md              # Technical decisions and improvements
```

## 🎯 Key Components

### Frontend Components

- **KPICards**: Display key performance indicators
- **Chart**: Interactive data visualization
- **ProductTable**: Tabular view of product data with sorting and filtering
- **ProductDrawer**: Detailed product information panel
- **Filters**: Date range and category filtering controls

### Backend Features

- **GraphQL Schema**: Type-safe API with flexible queries
- **Resolvers**: Data fetching and business logic
- **Mock Data**: Sample supply chain data for development

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the server directory:

```env
PORT=4000
NODE_ENV=development
```

### GraphQL Playground

Access the GraphQL Playground at `http://localhost:4000/graphql` to:
- Explore the API schema
- Test queries and mutations
- View documentation

## 📊 Available Queries

### Get Dashboard Data
```graphql
query GetDashboardData {
  dashboard {
    totalProducts
    lowStockProducts
    totalSuppliers
    averageLeadTime
  }
}
```

### Get Products
```graphql
query GetProducts($category: String, $supplier: String) {
  products(category: $category, supplier: $supplier) {
    id
    name
    category
    supplier
    stockLevel
    price
    leadTime
  }
}
```

### Get Chart Data
```graphql
query GetChartData($period: String!) {
  chartData(period: $period) {
    date
    stockLevel
    orders
    deliveries
  }
}
```

## 🎨 Styling

The project uses **Tailwind CSS** for styling with:
- Responsive design utilities
- Custom color scheme
- Component-based styling
- Dark mode support (planned)

## 📦 Available Scripts

### Client Scripts
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

### Server Scripts
- `npm start` - Start GraphQL server
- `npm dev` - Start with nodemon (development)
