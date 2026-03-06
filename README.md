# 🥐 Third Day Bakery System

## About This Project
A modern e-commerce platform built for a bakery, featuring a smooth shopping experience, order management, and an administrative dashboard. This project utilizes the power of **Laravel 11**, **Inertia.js (React)**, and **Tailwind CSS**.

![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## Images

### Homepage
![Homepage](public/images/homepage.png)
*Landing page showcasing featured bakery items and promotions.*

### Product Page
![Product Page](public/images/product.png)
*Detailed product view with flavor/size variants and add-to-cart functionality.*

### Admin Dashboard
![Admin Dashboard](public/images/admin-dashboard.png)
*Admin dashboard displaying sales overview and recent orders.*

## ✨ Key Features

### 🛍️ Customer Experience
- **Product Catalog**: Browse bakery items with multiple images and variants (flavors, sizes).
- **Shopping Cart**: Real-time cart management with quantity updates.
- **Checkout System**: 
  - Integrated shipping calculation (West Malaysia vs. East Malaysia logic).
  - Discount code/coupon application.
  - Payment method selection (TNG, FPX).
- **User Dashboard**: Track order history and current order status.
- **Authentication**: Secure login and registration.

### 👨‍🍳 Admin Management
- **Dashboard**: 
  - Real-time sales statistics (Daily, Weekly, Monthly revenue).
  - List of recent transaction orders.
- **Order Management**: View customer shipping details, items purchased, and payment status.

## 🛠️ Technology Stack

- **Backend**: Laravel 11 (PHP)
- **Frontend**: Inertia.js with React
- **Styling**: Tailwind CSS
- **Database**: MySQL
- **State Management**: React Hooks & Inertia Props

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
- PHP 8.2+
- Composer
- Node.js & NPM
- MySQL

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/laravel-bakery.git
   cd laravel-bakery
   ```

2. **Install Backend Dependencies**
   ```bash
   composer install
   ```

3. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

4. **Environment Configuration**
   Copy the example environment file and configure your database settings.
   ```bash
   cp .env.example .env
   ```
   
   Open `.env` and update your database credentials:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=laravelbakery
   DB_USERNAME=root
   DB_PASSWORD=
   ```

   *Tip: For local testing without setting up a mail server, use the log driver to see emails in `storage/logs/laravel.log`:*
   ```env
   MAIL_MAILER=log
   ```

5. **Generate App Key**
   ```bash
   php artisan key:generate
   ```

6. **Run Migrations & Seed Database**
   ```bash
   php artisan migrate --seed
   ```

   *Seeders include Categories, Products, and some default Admins/Users for testing.*

7. **Start Development Servers**
   You need two terminals running:
   
   *Terminal 1 (Laravel Server):*
   ```bash
   php artisan serve
   ```

   *Terminal 2 (Vite/Frontend):*
   ```bash
   npm run dev
   ```

8. **Visit the App**
   Open your browser and navigate to `http://localhost:8000`.

## 🧪 Testing

To run the test suite:
```bash
php artisan test
```

## 📄 License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
