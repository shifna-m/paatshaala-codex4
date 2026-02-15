# E-Commerce Web Application

A modern, full-featured e-commerce web application built with React, Vite, and Tailwind CSS.

## Features

### User Features
- **Product Browsing**: View all products with search, filter, and sort functionality
- **Product Details**: Detailed product pages with image galleries
- **Shopping Cart**: Add/remove items, quantity control, persistent storage
- **Checkout Process**: Complete checkout flow with payment simulation
- **User Authentication**: Login and registration with role-based access
- **Order History**: View past orders
- **User Profile**: Manage account information
- **Wishlist**: Save favorite products (UI ready, functionality can be added)

### Admin Features
- **Dashboard**: Analytics and overview
- **Product Management**: Add, edit, delete products (UI ready)
- **User Management**: Manage user accounts (UI ready)
- **Order Management**: View and update orders (UI ready)

### UI/UX Features
- **Modern Design**: Glassmorphism cards, premium styling
- **Dark/Light Theme**: Toggle between themes
- **Responsive Design**: Works on all device sizes
- **Smooth Animations**: Page transitions and micro-interactions
- **Loading States**: Skeletons and loaders
- **Toast Notifications**: User feedback
- **404 Page**: Custom not found page

## Tech Stack

- **Frontend**: React 19 + Vite
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Data Persistence**: LocalStorage
- **API**: Fake Store API (https://fakestoreapi.com)

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd codex
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable UI components
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Input.jsx
│   ├── Loader.jsx
│   └── Toast.jsx
├── context/         # React Context providers
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   └── ThemeContext.jsx
├── hooks/           # Custom React hooks
│   └── useLocalStorage.js
├── layouts/         # Layout components
│   └── MainLayout.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Products.jsx
│   ├── ProductDetail.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── PaymentSuccess.jsx
│   ├── Orders.jsx
│   ├── Profile.jsx
│   ├── AdminDashboard.jsx
│   └── NotFound.jsx
├── routes/          # Routing components
│   └── ProtectedRoute.jsx
├── services/        # API services
│   └── api.js
├── utils/           # Utility functions
│   └── constants.js
└── App.jsx          # Main app component
```

## Demo Credentials

### Admin Account
- Email: `admin@example.com`
- Password: `admin`

### User Account
- Email: `user@example.com`
- Password: `user`

## Features in Detail

### Authentication
- JWT mock authentication
- Role-based access control (User/Admin)
- Protected routes
- Persistent login state

### Shopping Cart
- Context-based state management
- LocalStorage persistence
- Real-time updates
- Price calculations with tax and shipping

### Product Management
- Fetch products from Fake Store API
- Search and filter functionality
- Category-based filtering
- Price and rating sorting

### Responsive Design
- Mobile-first approach
- Tailwind CSS for styling
- Glassmorphism effects
- Smooth animations

### Theme Support
- Dark and light mode
- System preference detection
- Persistent theme choice

## API Integration

The application integrates with the [Fake Store API](https://fakestoreapi.com) for:
- Product listings
- Product details
- Categories
- User data simulation

## Future Enhancements

- Real backend integration
- Payment gateway integration
- Image upload functionality
- Advanced search with filters
- Wishlist functionality
- Product reviews and ratings
- Inventory management
- Email notifications
- Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes. Feel free to use and modify as needed.

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
