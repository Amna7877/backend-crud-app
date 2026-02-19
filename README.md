# CRUD API Project

A simple RESTful API built with Node.js and Express that demonstrates basic CRUD operations.

## 📋 Overview

This project implements a basic CRUD (Create, Read, Update, Delete) API for managing items. It serves as a learning resource for understanding RESTful API concepts and Express.js fundamentals.

## 🚀 Features

- **GET** - Retrieve all items or a specific item by ID
- **POST** - Create a new item
- **PUT** - Update an existing item
- **DELETE** - Remove an item

## 🛠️ Technologies Used

- Node.js
- Express.js
- JavaScript

## 📁 Project Structure

```
├── index.js          # Main server file
└── README.md         # Project documentation
```

## 🔧 Installation & Setup

1. Clone the repository
```bash
git clone <your-repo-url>
cd <project-folder>
```

2. Install dependencies
```bash
npm install express
```

3. Start the server
```bash
node index.js
```

4. The server will run at `http://localhost:3000`

## 📝 API Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/items` | Get all items | - |
| GET | `/items/:id` | Get item by ID | - |
| POST | `/items` | Create new item | `{ "name": "string", "desc": "string" }` |
| PUT | `/items/:id` | Update item | `{ "name": "string", "desc": "string" }` |
| DELETE | `/items/:id` | Delete item | - |

## 💡 Usage Examples

### Get all items
```bash
GET http://localhost:3000/items
```

### Create new item
```bash
POST http://localhost:3000/items
Content-Type: application/json

{
    "name": "New Item",
    "desc": "Item description"
}
```

### Update an item
```bash
PUT http://localhost:3000/items/1
Content-Type: application/json

{
    "name": "Updated Name",
    "desc": "Updated description"
}
```

### Delete an item
```bash
DELETE http://localhost:3000/items/1
```

## ⚠️ Common Issues & Solutions

### 500 Error on PUT Request
**Issue**: PUT request fails with "Cannot read properties of undefined (reading 'name')"

**Solution**: Always include a JSON body in your PUT requests:
```json
{
    "name": "Item Name",
    "desc": "Item Description"
}
```

## 📦 Sample Data

The server starts with two default items:
```json
[
    { "id": 1, "name": "Item 1", "desc": "1st item" },
    { "id": 2, "name": "Item 2", "desc": "2nd item" }
]
```

## 🎯 Learning Outcomes

- Understanding RESTful API design
- Express.js routing basics
- HTTP methods (GET, POST, PUT, DELETE)
- Request/Response handling
- JSON data parsing
- Error handling in APIs

## 📄 License

MIT
