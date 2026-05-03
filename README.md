# InBar - Smart Inventory Management System

A modern, role-based inventory management system built with React, TypeScript, and Supabase. InBar provides real-time stock tracking, audit logs, and comprehensive inventory management for businesses of all sizes.

## 🚀 Tech Stack

- **Frontend:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Routing:** React Router DOM
- **Backend:** Supabase (PostgreSQL + Real-time)
- **Charts:** Recharts
- **Icons:** Lucide React

## ✨ Key Features

### Role-Based Access Control
- **Admin Role:** Full access to inventory management, audit logs, and system settings
- **Staff Role:** Access to dashboard and stock movement operations
- Secure authentication with session persistence

### Real-Time Inventory Management
- Live stock level tracking with automatic updates
- Low stock alerts with urgency indicators (Critical, Warning, Low)
- Product categorization and SKU management
- Add, edit, and delete products with validation

### Stock Movement Tracking
- Record stock in/out operations with reasons
- Real-time stock level updates
- Automatic audit log generation
- Stock activity charts for visual insights

### Audit Logs
- Comprehensive activity tracking
- User attribution for all stock movements
- Searchable and filterable log history
- Clear positive/negative quantity indicators

### Indonesian Rupiah (IDR) Support
- Native Indonesian currency formatting
- Price input with natural IDR formatting
- Professional currency display throughout the application

### Dashboard Analytics
- Real-time statistics (Total Products, In Stock, Low Stock, Out of Stock)
- Stock activity charts over time
- Low stock alerts overview
- Quick access to key metrics

## 📋 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Note:** Never commit your `.env` file to version control. Use `.env.example` as a template for team members.

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aramdaniii/e-inventory.git
   cd e-inventory
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Add your Supabase project URL and anon key

4. **Set up Supabase database**
   - Run the SQL schema provided in `database-schema.sql`
   - Configure Row Level Security (RLS) policies as needed

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## 🔐 Default Credentials

**Admin User:**
- Email: `admin@inbar.com`
- Password: `admin123`

**Staff User:**
- Email: `staff@inbar.com`
- Password: `staff123`

**Note:** These are mock credentials for development. Implement proper authentication for production use.

## 📁 Project Structure

```
e-inventory/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Layout.tsx     # Main layout with sidebar
│   │   ├── Dashboard.tsx  # Dashboard component
│   │   ├── ProtectedRoute.tsx  # Route protection
│   │   └── ...
│   ├── pages/            # Page components
│   │   ├── Login.tsx      # Login page
│   │   ├── Inventory.tsx  # Inventory management
│   │   ├── StockMovement.tsx  # Stock tracking
│   │   └── AuditLogs.tsx  # Audit logs
│   ├── lib/               # Utilities and services
│   │   ├── supabaseClient.ts  # Supabase client
│   │   ├── inventoryService.ts # Inventory operations
│   │   └── connectionTest.ts   # Connection testing
│   ├── store/             # State management
│   │   └── authStore.ts   # Authentication state
│   ├── types/             # TypeScript types
│   ├── utils/             # Helper functions
│   └── App.tsx            # Main app component
├── public/                # Static assets
├── .env                   # Environment variables (not committed)
├── .env.example           # Environment template
├── .gitignore             # Git ignore rules
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
└── tsconfig.json          # TypeScript configuration
```

## 🎨 Features Overview

### Dashboard
- Real-time inventory statistics
- Stock activity charts
- Low stock alerts panel
- Quick navigation to all sections

### Inventory Management
- Product listing with search and filter
- Add/Edit/Delete products
- Stock level monitoring
- Low stock indicators
- Category management

### Stock Movement
- Record stock in/out operations
- Real-time stock updates
- Reason tracking
- User attribution

### Audit Logs
- Complete activity history
- Searchable logs
- User tracking
- Quantity change indicators

## 🔒 Security Features

- Role-based access control
- Protected routes
- Session persistence
- Environment variable protection
- Row Level Security (RLS) ready

## 📝 Database Schema

The application uses two main tables:

- **products:** Stores product information (id, name, sku, category, stock, min_stock, price)
- **stock_logs:** Tracks all stock movements (id, product_id, change_amount, type, user_id, created_at)

See `database-schema.sql` for complete schema and RLS policies.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Arif Ramdani**
- GitHub: [@aramdaniii](https://github.com/aramdaniii)

## 🙏 Acknowledgments

- Supabase for the amazing backend platform
- React team for the excellent framework
- Tailwind CSS for the utility-first CSS framework
- All open-source contributors
