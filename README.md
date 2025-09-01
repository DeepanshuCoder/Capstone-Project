# 🛒 Online Shopping Application (Capstone Project)

An **end-to-end Online Shopping System** built with:

- **Frontend:** Vite + React, Bootstrap 5, Axios, React Router  
- **Backend:** Spring Boot (REST APIs), Spring Security (JWT)  
- **Database:** MySQL  
- **Documentation:** Swagger/OpenAPI  

---

## 📦 Features

### Customer
- Register & Login (JWT-based authentication)
- Browse, search, and filter products
- Add to Cart / Remove from Cart / Update quantity
- Place Orders & Checkout with dummy payments
- View Order History & Payment History
- Profile management

### Admin
- Login as Admin
- Manage Products (CRUD)
- Manage Categories (CRUD)
- Manage Orders (update status: Pending, Shipped, Delivered, etc.)
- Manage Users
- View Reports (sales, products)

---

## 📂 Project Structure

online-shopping-app/
│── backend/ (Spring Boot project)
│ ├── src/main/java/com/example/onlineshopping/
│ │ ├── entity/ # JPA entities
│ │ ├── repository/ # Spring Data JPA Repos
│ │ ├── service/ # Business logic
│ │ ├── controller/ # REST APIs
│ │ ├── security/ # JWT, Auth filter, UserDetails
│ │ └── OnlineShoppingApplication.java
│ ├── src/main/resources/
│ │ ├── application.properties (MySQL config, JWT secret, etc.)
│ └── pom.xml
│
│── frontend/ (Vite + React project)
│ ├── public/
│ │ └── bg-shopping.jpg # background image
│ ├── src/
│ │ ├── components/ # Navbar, Footer, ProductCard
│ │ ├── context/ # AuthContext (JWT state)
│ │ ├── pages/ # Home, Cart, Checkout, Profile, Admin dashboard
│ │ │ └── admin/ # Admin-only pages
│ │ ├── services/api.js # Axios instance + JWT interceptor
│ │ ├── App.jsx # Routing
│ │ ├── main.jsx
│ │ └── index.css # Global styles + background
│ ├── package.json
│ └── vite.config.js

yaml
Copy code

---

## ⚙️ Backend Setup (Spring Boot)

1. **Database Setup**
   - Install MySQL
   - Create database:
     ```sql
     CREATE DATABASE shoppingdb;
     ```
   - Update `src/main/resources/application.properties`:
     ```properties
     spring.datasource.url=jdbc:mysql://localhost:3306/shoppingdb
     spring.datasource.username=root
     spring.datasource.password=yourpassword
     spring.jpa.hibernate.ddl-auto=update
     spring.jpa.show-sql=true
     jwt.secret=your_secret_key
     ```

2. **Build & Run**
   ```bash
   cd backend
   mvn clean install
   mvn spring-boot:run
Backend runs at http://localhost:8080

Swagger API Docs
Once running, open:

bash
Copy code
http://localhost:8080/swagger-ui.html
or

bash
Copy code
http://localhost:8080/swagger-ui/index.html
⚛️ Frontend Setup (Vite + React)
Install Dependencies

bash
Copy code
cd frontend
npm install
Run Dev Server

bash
Copy code
npm run dev
Frontend runs at http://localhost:3000

Build for Production

bash
Copy code
npm run build
🔑 Authentication Flow (JWT)
Register → POST /api/auth/register

Login → POST /api/auth/login returns JWT

JWT is stored in localStorage and sent in Authorization: Bearer <token> header on API calls.

Role-based Access:

CUSTOMER: Cart, Orders, Profile

ADMIN: Admin Dashboard, Products/Categories/Orders management

📡 REST API Endpoints
Authentication
POST /api/auth/register → Register new user

POST /api/auth/login → Login & get JWT

Users
GET /api/users/{id} → Get user profile

PUT /api/users/{id} → Update profile

Products
GET /api/products → Get all products

GET /api/products/{id} → Get product by ID

POST /api/products (Admin) → Add product

PUT /api/products/{id} (Admin) → Update product

DELETE /api/products/{id} (Admin) → Delete product

Categories
GET /api/categories

POST /api/categories (Admin)

PUT /api/categories/{id} (Admin)

DELETE /api/categories/{id} (Admin)

Cart
POST /api/cart → Add item to cart

GET /api/cart/{userId} → View user cart

DELETE /api/cart/{id} → Remove item

Orders
POST /api/orders → Place order

GET /api/orders/{userId} → Get user orders

GET /api/orders (Admin) → Get all orders

PUT /api/orders/{id} (Admin) → Update order status

Payments
POST /api/payments → Process payment

GET /api/payments/my → Get user payments

🚀 Running End-to-End
Start MySQL and ensure database shoppingdb exists.

Run backend:

bash
Copy code
cd backend
mvn spring-boot:run
API is now live at http://localhost:8080/api.

Run frontend:

bash
Copy code
cd frontend
npm run dev
Open http://localhost:3000 in browser.

Register a user (default role = CUSTOMER).

Manually insert an Admin user in DB (role = ADMIN) to access admin dashboard.

Browse products, add to cart, checkout, place orders, and explore the dashboard.

📖 Notes
This is a demo project with dummy payment integration.

Passwords are hashed using BCrypt.

Swagger UI provides live API docs and testing.

Future enhancements:

Real payment gateway (Stripe/Razorpay)

Wishlist & recommendations

Multi-vendor support

Mobile app version

👨‍💻 Authors
Capstone Project Team

Frontend: React (Vite)

Backend: Spring Boot + MySQL
