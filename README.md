# REST API Projects using Node.js, Express & MongoDB

This repository contains multiple backend REST API projects built using:

- Node.js
- Express.js
- MongoDB
- Mongoose

---

# Projects Included

## 1. StudentManagementAPI

A REST API for managing university students.

### Features

- Create Student
- Get All Students
- Get Student by ID
- Search Students by Name
- Filter Students by Department
- Pagination
- Update Student
- Partial Update Student
- Delete Student
- Soft Delete (Deactivate Student)

### Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Validator

### API Base URL

```bash
/api/students
```

---

## 2. BlogAPI

A blogging platform REST API with users, posts, and comments.

### Features

- User Registration
- Get Users
- Create Posts
- Get All Posts
- Get Single Post
- Get Posts by Tag
- Update Post
- Delete Post
- Add Comments
- Get Comments
- Delete Comments
- MongoDB Relationships using populate()

### Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs

### API Base URLs

```bash
/api/users
/api/posts
/api/comments
```

---

# Installation

Clone the repository:

```bash
git clone https://github.com/your-username/REST-API-Projects-NodeJS.git
```

Move into the project directory:

```bash
cd REST-API-Projects-NodeJS
```

---

# Install Dependencies

For StudentManagementAPI:

```bash
cd StudentManagementAPI
npm install
```

For BlogAPI:

```bash
cd BlogAPI
npm install
```

---

# Environment Variables

Create a `.env` file inside each project folder.

## StudentManagementAPI

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/universityDB
```

## BlogAPI

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blogDB
```

---

# Run the Projects

## StudentManagementAPI

```bash
cd StudentManagementAPI
npm start
```

## BlogAPI

```bash
cd BlogAPI
npm start
```

---

# Author

Aman Imran