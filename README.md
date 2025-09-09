# Electric Vehicle Analytics Dashboard

A modern, responsive React-based dashboard for analyzing electric vehicle data from Washington State. This application provides comprehensive insights into electric vehicle registrations, CAFV eligibility, and fleet analytics.

## 🌐 Live Demo

**Hosted URL:** [https://d3oqxvhwz04wjz.cloudfront.net/](https://d3oqxvhwz04wjz.cloudfront.net/)

## 📊 What We Built

This project is a comprehensive **Electric Vehicle Analytics Dashboard** that processes and visualizes real-world electric vehicle data from Washington State. Here's what we accomplished:

### 🚗 Data Processing

- **CSV Data Integration**: Parsed and processed a large dataset of 50,000+ electric vehicle registrations
- **Data Transformation**: Converted raw CSV data into a structured format suitable for visualization
- **Real-time Statistics**: Calculated key metrics including total vehicles, CAFV eligibility, average range, and fleet value

### 📈 Interactive Visualizations

- **Statistical Cards**: Four key metric cards showing:
  - Total Electric Vehicles count
  - CAFV Eligible Vehicles percentage
  - Average Electric Range in miles
  - Total Fleet Value in currency
- **Interactive Charts**: Multiple chart types including:
  - Area charts for trend analysis
  - Bar charts for comparative data
  - Pie charts for distribution analysis
- **Responsive Data Table**: Sortable and filterable table with all vehicle details

### 🎨 Modern UI/UX

- **Responsive Design**: Mobile-first approach with breakpoint-specific layouts
- **Dark/Light Mode**: Theme switching capability
- **Modern Components**: Built with Radix UI and custom components
- **Smooth Animations**: Hover effects and transitions for better user experience
- **Accessibility**: WCAG compliant components and keyboard navigation

### 🛠️ Technical Implementation

- **React 19**: Latest React features and performance optimizations
- **TanStack Router**: File-based routing for better organization
- **Recharts**: Professional charting library for data visualization
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Vite**: Fast build tool and development server
- **TypeScript Support**: Type safety and better developer experience

## 🚀 Key Features

### Data Analytics

- **EV Statistics**: Comprehensive analysis of electric vehicle data
- **CAFV Eligibility**: Clean Alternative Fuel Vehicle eligibility tracking
- **Range Analysis**: Electric range statistics and trends
- **Fleet Valuation**: Total MSRP value calculations

### User Interface

- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Interactive Charts**: Click, hover, and filter capabilities
- **Data Export**: CSV data processing and display
- **Search & Filter**: Advanced data table functionality

### Performance

- **Optimized Rendering**: Efficient data processing for large datasets
- **Lazy Loading**: Components load as needed
- **Bundle Optimization**: Minimal bundle size with tree shaking

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/dashboard/          # Main dashboard components
│   ├── components/             # Reusable UI components
│   │   ├── ui/                # Base UI components (shadcn/ui)
│   │   ├── chart-area-interactive.jsx
│   │   ├── data-table.jsx
│   │   └── section-cards.jsx
│   ├── lib/                   # Utility functions
│   │   ├── csv-parser.js      # CSV data processing
│   │   ├── ev-statistics.js   # EV calculations
│   │   └── chart-data-generator.js
│   └── pages/                 # Route pages
├── public/                    # Static assets
└── dist/                      # Production build
```

## 🛠️ Technologies Used

- **Frontend Framework**: React 19
- **Routing**: TanStack Router
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Tabler Icons + Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## 📊 Data Source

The dashboard processes electric vehicle registration data from Washington State, including:

- Vehicle identification (VIN, Make, Model, Year)
- Location data (County, City, State, Postal Code)
- Electric vehicle specifications (Type, Range, MSRP)
- CAFV eligibility status
- Geographic and utility information

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd assignment
   ```

2. **Install dependencies**

   ```bash
   cd frontend
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:

- **Desktop**: Full feature set with sidebars and detailed charts
- **Tablet**: Adapted layout with collapsible sections
- **Mobile**: Touch-friendly interface with stacked components

## 🎯 Future Enhancements

- Real-time data updates
- Advanced filtering and search capabilities
- Data export functionality
- Geographic mapping integration
- User authentication and data persistence

---

**Live Demo**: [https://d3oqxvhwz04wjz.cloudfront.net/](https://d3oqxvhwz04wjz.cloudfront.net/)

Built with ❤️ using React, Tailwind CSS, and modern web technologies.
