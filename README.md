# ShopSphere

A full-stack e-commerce platform being built incrementally: Spring Boot + JWT auth backend, React (Vite) frontend, MySQL database.

**Current state: auth + product listing.** More features (cart, checkout, orders, payments) are being added feature-by-feature, each as its own commit.

## Stack

- **Backend**: Java 17, Spring Boot 3, Spring Security (JWT), Spring Data JPA, MySQL
- **Frontend**: React 18, Vite, React Router, Axios

## Run it locally

### 1. Database
```sql
CREATE DATABASE shopsphere_db;
```

### 2. Backend
```bash
cd backend
mvn spring-boot:run
```
Runs on `http://localhost:8080`. Tables are created automatically on first run via Hibernate.

Seed a few products:
```sql
USE shopsphere_db;
INSERT INTO categories (name) VALUES ('Electronics'), ('Clothing'), ('Home & Kitchen'), ('Books');
INSERT INTO products (name, description, price, stock_quantity, category_id) VALUES
('Mechanical Keyboard', 'RGB backlit, blue switches', 2499.00, 30, 1),
('USB-C Hub', '7-in-1, HDMI + card reader', 1299.00, 45, 1),
('Cotton T-Shirt', 'Unisex, breathable fabric', 499.00, 100, 2),
('Ceramic Mug Set', 'Set of 4, dishwasher safe', 899.00, 40, 3),
('Atomic Habits', 'Bestselling book by James Clear', 399.00, 60, 4);
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`.

## Roadmap

- [x] JWT auth (register/login)
- [x] Product catalog
- [ ] Shopping cart
- [ ] Checkout & order history
- [ ] Payment integration
- [ ] Deployment
