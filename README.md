<!-- # 🎓 EduLearn – Learning Management System (LMS)

A modern, full-stack Learning Management System built to provide an interactive online learning experience for students and teachers.

## 🚀 About the Project

EduLearn is a web-based LMS platform where teachers can create and manage courses, upload learning content, create quizzes and assignments, while students can enroll in courses, watch lectures, submit assignments, and track their learning progress.

## ✨ Features

### 👨‍🎓 Student Features
- Student Registration and Login
- Browse Published Courses
- Enroll in Courses
- Access Enrolled Courses
- Watch Course Lectures
- Attempt Online Quizzes
- View Quiz Results
- Submit Assignments
- Track Learning Activities
- Manage Student Profile

### 👨‍🏫 Teacher Features
- Teacher Registration and Login
- Create and Manage Courses
- Update and Delete Courses
- Manage Course Lectures
- Create Quizzes
- Create Assignments
- View Student Submissions
- Grade Assignments
- Teacher Dashboard

### 🔐 Authentication & Security
- Role-Based Authentication
- Protected Routes
- Secure Password Handling
- Cookie-Based Authentication
- Student and Teacher Authorization

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- Redux Toolkit
- RTK Query
- React Router DOM
- Tailwind CSS
- Shadcn/UI
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Cookie Parser
- CORS

## 📂 Project Structure

```text
EduLearn/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── featured/
│   │   ├── app/
│   │   ├── Layout/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── database/
│   ├── server.js
│   └── package.json
│
└── README.md
```

*Adjust folder names according to your actual project structure.*

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd EduLearn
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend in your browser:

```text
http://localhost:5173
```

## 🔗 API Routes

| Module | Endpoint |
|---|---|
| User | `/api/v1/user` |
| Course | `/api/v1/course` |
| Lecture | `/api/v1/lecture` |
| Enrollment | `/api/v1/enrollment` |
| Quiz | `/api/v1/quiz` |
| Assignment | `/api/v1/assignment` |

## 🎯 Project Objectives

- Provide an online learning platform.
- Make course management easier for teachers.
- Allow students to learn from anywhere.
- Support online quizzes and assignments.
- Manage student learning activities efficiently.

## 🔮 Future Improvements

- Online Payment Gateway
- Course Reviews and Ratings
- Progress Tracking
- Certificate Generation


## 👨‍💻 Developer

**EduLearn – Learning Management System**

Developed as a Full Stack Web Development Project.

## 📄 License

This project is developed for educational and learning purposes. -->
