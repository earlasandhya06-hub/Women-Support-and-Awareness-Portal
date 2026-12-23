# Women Support and Awareness Portal

## Project Overview

The Women Support and Awareness Portal is a web application designed to provide information about women's rights, government schemes, legal services, helplines and support organizations.

The main objective is to improve awareness and help women find useful information and support services in one place.

## Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript
- Vite

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication

## Main Features

1. Home Page
2. Women Support Resources
3. Search and Category Filtering
4. Admin Login
5. Admin Dashboard
6. Add Resources
7. Edit Resources
8. Delete Resources
9. MongoDB Database Integration
10. Admin Authentication

## Project Structure

```text
Women-Support-and-Awareness-Portal/
│
├── client/
│   └── React Frontend
│
├── server/
│   └── Node.js Backend
│
├── Screenshots/
│   └── Project Screenshots
│
└── README.md
```

## Installation and Execution

### 1. Clone the Project

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Start the Backend

```bash
cd server
npm install
npm run dev
```

### 3. Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

### 4. Open the Application

```text
http://localhost:5173/
```

## Backend API

Base URL:

```text
http://localhost:5000/api
```

Main endpoints:

- POST `/auth/login`
- GET `/resources`
- POST `/resources`
- GET `/resources/:id`
- PUT `/resources/:id`
- DELETE `/resources/:id`

## Database

Database: MongoDB Atlas

Collection: resources

## Screenshots

Project screenshots are available in the `Screenshots` folder.

## Conclusion

The Women Support and Awareness Portal provides a centralized platform for accessing information about women's rights, government schemes and support services. It also provides an admin dashboard to manage resources efficiently.