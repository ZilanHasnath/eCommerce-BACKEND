# eCommerce Backend API

## Description

This project is a backend API for an eCommerce application. It provides functionality for user authentication, cart management, and order processing. The project follows a structured approach using controllers, models, and routes.

---

## Features

### User

* User signup
* User login
* View user profile

### Cart

* Add items to cart
* Delete items from cart
* View cart

### Order

* Create order
* View orders

---

## Project Structure

```
eCommerce-Backend/
│
├── controllers/
│   ├── order/
│   │   ├── cart.js
│   │   └── order.js
│   └── user/
│       ├── login.js
│       ├── signup.js
│       └── profile.js
│
├── models/
│   ├── cartModel.js
│   ├── orderModel.js
│   └── userModel.js
│
├── routes/
│   ├── cartRoutes.js
│   ├── orderRoutes.js
│   └── userRoutes.js
│
├── server.js
└── README.md
```

---

## API Endpoints

User routes:

```
/api/user
```

Cart routes:

```
/api/cart
```

Order routes:

```
/api/order
```

---

## Technologies Used

* Node.js
* Express.js
* MongoDB

---

## Installation

Clone the repository:

```bash
git clone https://github.com/ZilanHasnath/eCommerce-BACKEND.git
```

Navigate to the project folder:

```bash
cd eCommerce-BACKEND
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory and add the following:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Do not expose your actual database credentials.

---

## Running the Project

Start the server:

```bash
npm run dev
```

The server will run on:

```
http://localhost:5000
```

---

## Example Requests

User signup:

```
POST /api/user/signup
```

User login:

```
POST /api/user/login
```

Add to cart:

```
POST /api/cart/add
```

Create order:

```
POST /api/order/create
```

---

## Contributing

Contributions are welcome. Fork the repository, create a new branch, make your changes, and submit a pull request.

---

## License

This project is licensed under the MIT License.

---

## Author

GitHub: https://github.com/ZilanHasnath
