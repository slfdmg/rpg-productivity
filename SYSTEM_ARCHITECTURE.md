  SYSTEM ARCHITECTURE

   RPG Productivity Journal

---

  1. High Level Architecture

The system consists of:

Frontend  
Backend API  
Database  
AI Service  
Payment Service

Architecture:

User → Frontend (Next.js) → Backend API (NestJS) → PostgreSQL

External Services:

OpenAI API  
Stripe API  
Weather API

---

  2. Technology Stack

Frontend

Next.js  
TypeScript  
TailwindCSS  
Framer Motion

Backend

NestJS  
TypeScript  
Prisma ORM  
PostgreSQL

Infrastructure

Docker  
Nginx  
Redis (optional)

Authentication

JWT  
Refresh Tokens

Realtime

WebSockets (Socket.io)

---

  3. Core Modules

Backend modules:

Auth Module  
User Module  
Task Module  
Habit Module  
Journal Module  
Goal Module  
Character Module  
Achievement Module  
Friends Module  
Learning Module  
Weather Module  
AI Module  
Subscription Module

---

  4. Database Design

Core entities:

User  
Profile  
Character  
Task  
Habit  
JournalEntry  
Goal  
Achievement  
Friendship  
Course  
Lesson  
LessonProgress  
WeightEntry  
MoodEntry  
Subscription

---

  5. AI Task Parsing Flow

1 User sends message to AI assistant

2 Backend sends message to OpenAI

3 OpenAI returns structured JSON

Example output:

{
 "completed_tasks": [
   "Gym workout"
 ],
 "new_tasks": [
   {
     "title": "Meet girlfriend",
     "time": "1 hour from now"
   },
   {
     "title": "Go to office",
     "date": "next Monday"
   }
 ]
}

4 Backend converts this into database entries.

---

  6. Character XP Formula

XP sources:

Tasks  
Habits  
Lessons  
Achievements

Example leveling formula:

level = floor(sqrt(xp / 100))

---

  7. Security

Security measures:

Password hashing (bcrypt)

JWT authentication

Rate limiting

Input validation

CORS protection

Helmet middleware

---

  8. Subscription System

Stripe integration.

Flow:

User selects subscription

Frontend → Backend

Backend → Stripe Checkout

Stripe webhook updates subscription status.

---

  9. Deployment

Docker containers:

frontend  
backend  
database  
nginx

Docker Compose manages services.

---

  10. Scalability Strategy

Future scaling:

Redis caching

CDN for static assets

Horizontal backend scaling

Read replicas for database