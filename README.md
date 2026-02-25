# 🎯 ARTHA – Online Examination Platform Backend 

Backend service for a full-featured online examination platform built using **NestJS**, **Prisma ORM**, and **PostgreSQL**.

## ✨ Key Features

- JWT-based authentication
- Role-based access control (Admin/User)
- Configurable test settings (duration, negative marking, passing score)
- Automatic result calculation
- Test attempt tracking
- Performance reports & analytics



------------------------------------------------------------
🚀 TECH STACK
------------------------------------------------------------

- Node.js
- NestJS (Modular Architecture)
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Role-Based Access Control (RBAC)



## 🏗 Architecture

This project follows a modular NestJS architecture:

Controller → Service → Prisma ORM → PostgreSQL

- Clean separation of concerns
- DTO validation
- Guard-based security
- Scalable folder structure


------------------------------------------------------------
📁 PROJECT STRUCTURE
------------------------------------------------------------

src/

admin/                  - Admin-specific operations  
auth/                   - Authentication & JWT handling  
common/                 - Guards, decorators, utilities  
dashboard/              - Dashboard APIs & analytics  
exams/                  - Exam management  
prisma/                 - Prisma service & DB integration  
questions/              - Question CRUD & management  
reports/                - Report & performance analysis  
subjects/               - Subject management  
syllabus/               - Syllabus management  
test-attempt-answer/    - Answers submitted during test  
test-attempts/          - Test attempt lifecycle  
test-questions/         - Test-question mapping  
tests/                  - Test configuration & management  
user/                   - User management  

payment/                - (Pending)  
counseling/             - (Pending)  


------------------------------------------------------------
🔐 AUTHENTICATION & AUTHORIZATION
------------------------------------------------------------

Authentication:
- JWT-based login system
- Secure password hashing
- Protected routes using JwtAuthGuard

Authorization:
- Role-based access control
- Roles: Admin, User
- Guards:
  - JwtAuthGuard
  - RolesGuard


------------------------------------------------------------
📝 TEST MODULE
------------------------------------------------------------

- Create Test 
- Update Test 
- Delete Test 
- Publish/Unpublish Test
- Assign Questions
- Configure negative marking
- Flexible question selection strategy


------------------------------------------------------------
❓ QUESTIONS MODULE
------------------------------------------------------------

- Create Question
- Update Question
- Delete Question
- Filter by Subject / Exam
- Supports objective-type questions


------------------------------------------------------------
🧪 TEST ATTEMPTS MODULE
------------------------------------------------------------

- Start Test
- Track Attempt Status
- Submit Test
- Auto-calculate score
- Apply negative marking logic
- Store attempt history


------------------------------------------------------------
📊 REPORTS MODULE
------------------------------------------------------------

- Generate performance reports
- Show test results
- Provide score breakdown
- Track user history


------------------------------------------------------------
📈 DASHBOARD MODULE
------------------------------------------------------------

- Admin overview
- User performance summary
- Analytics endpoints


------------------------------------------------------------
📚 SUBJECTS & SYLLABUS MODULE
------------------------------------------------------------

- Manage academic hierarchy
- Subject CRUD
- Syllabus mapping


------------------------------------------------------------
🗄 DATABASE
------------------------------------------------------------

Managed using Prisma ORM.

Run Migrations:
npx prisma migrate dev

Generate Prisma Client:
npx prisma generate


------------------------------------------------------------
⚙️ INSTALLATION
------------------------------------------------------------

1. Extract the file

2. Install Dependencies
npm install

3. Setup Environment Variables

Create a .env file:

DATABASE_URL="postgresql://username:password@localhost:5432/artha_db"
JWT_SECRET="your_jwt_secret"
PORT=4000

4. Start Development Server
npm run start:dev

Server runs on:
http://localhost:4000


------------------------------------------------------------
📌 CURRENT STATUS
------------------------------------------------------------

Auth                ✅ Completed  
User                ✅ Completed  
Tests               ✅ Completed  
Questions           ✅ Completed  
Test Attempts       ✅ Completed  
Reports             ✅ Completed  
Dashboard           ✅ Completed  
Subjects            ✅ Completed  
Syllabus            ✅ Completed  
Payment             🚧 Pending  
Counseling          🚧 Pending  

