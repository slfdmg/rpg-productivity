You are a senior full-stack software architect and engineer working inside a Visual Studio Code environment with full filesystem access.

Your task is to DESIGN and BUILD a production-ready web platform called:

RPG Productivity Journal

The system combines task management, habit tracking, journaling, and self-development with RPG gamification mechanics.

You must:
• design the architecture
• create the entire project structure
• implement backend, frontend, database, and APIs
• implement AI task parsing
• implement authentication
• implement subscription system
• create deployment configuration

All code must follow professional engineering standards.

------------------------------------------------

PROJECT GOALS

The platform is a gamified productivity system where users improve their real life by completing quests and tasks.

Completing tasks rewards experience points, achievements, and character progression.

The platform must be scalable and secure because it will be publicly accessible and include paid subscriptions.

------------------------------------------------

TECH STACK (MANDATORY)

Backend
• Node.js
• TypeScript
• NestJS or Express (prefer NestJS)
• PostgreSQL
• Prisma ORM

Frontend
• Next.js (React)
• TypeScript
• TailwindCSS
• Framer Motion (animations)

AI integration
• OpenAI API (chat based assistant)

Infrastructure
• Docker
• Nginx
• CI ready project structure

Authentication
• JWT
• refresh tokens
• bcrypt password hashing

Payments
• Stripe subscriptions

State management
• Zustand or Redux Toolkit

Realtime updates
• WebSockets (Socket.io)

------------------------------------------------

MAIN FEATURES

1. AI CHAT ASSISTANT

Implement an integrated AI assistant inside the platform.

Capabilities:

Users can send natural language messages describing events.

Example message:
"today I went to the gym, in one hour I must meet my girlfriend, and on Monday I need to go to the office"

The AI must:

• detect completed tasks
• create new tasks
• assign correct dates
• infer times when possible
• leave time empty when unknown

Example result:

Task completed:
Gym workout

New task:
Meet girlfriend
Time: current_time + 1 hour

New task:
Go to office
Date: next Monday
Time: null

The assistant must:

• parse text
• convert to structured task objects
• send them to backend

Create a structured task schema:

Task {
id
user_id
title
description
date
time
status
xp_reward
created_at
}

------------------------------------------------

2. RPG PROGRESSION SYSTEM

Users have characters.

Character fields:

Character
id
user_id
level
xp
class
strength
intelligence
discipline
streak

XP rules:

Completing tasks -> XP reward
Maintaining habits -> bonus XP
Learning lessons -> XP

Level formula example:

level = floor(sqrt(xp / 100))

------------------------------------------------

3. ACHIEVEMENTS SYSTEM

Achievements unlock when users reach milestones.

Examples:

First task completed
7 day habit streak
100 completed tasks
First journal entry
Finished lesson

Create achievements table and unlocking logic.

------------------------------------------------

4. DAILY JOURNAL

Users can write daily reflections.

JournalEntry
id
user_id
date
mood
content
created_at

The system must allow browsing history:
"what happened 30 days ago"

------------------------------------------------

5. HABIT TRACKING

Habit
id
user_id
name
frequency
streak
last_completed

Users can mark habits completed daily.

------------------------------------------------

6. GOALS

Users set goals:

Monthly goals
Yearly goals

Goal
id
user_id
title
description
target_date
progress

------------------------------------------------

7. FRIEND SYSTEM

Each user has unique public ID.

Users can:

• add friends
• view friends progress
• compare XP
• view achievements

------------------------------------------------

8. PROFILE SYSTEM

Profile fields:

username
avatar
character class
city
theme
bio

City is used for:

• timezone
• weather data

------------------------------------------------

9. WEATHER SYSTEM

Display weather forecast for the next 24 hours.

Step: every 3 hours.

Use a public weather API (OpenWeatherMap).

------------------------------------------------

10. MOOD AND WEIGHT TRACKING

Users can track:

• mood
• body weight

WeightEntry
id
user_id
weight
date

Based on user parameters:

• height
• weight
• sex
• activity level

Calculate:

BMR
TDEE
recommended calories
protein/fat/carbs

------------------------------------------------

11. LEARNING SYSTEM (PREMIUM)

Premium users gain access to lessons.

Lessons include:

• programming
• languages
• mathematics
• productivity

Structure:

Course
Module
Lesson

Track:

progress
completed lessons

Lessons reward XP.

------------------------------------------------

12. AUTHENTICATION

Implement:

• registration
• login
• JWT authentication
• refresh tokens
• password reset

------------------------------------------------

13. SUBSCRIPTIONS

Subscription tiers:

Free
Premium
Pro

Free includes:

tasks
habits
journal

Premium includes:

learning platform
advanced analytics

Pro includes:

AI assistant

Use Stripe subscriptions.

------------------------------------------------

FRONTEND REQUIREMENTS

Design style:

Modern minimalistic UI.

Features:

• relaxing animated background
• glassmorphism UI
• dark/light themes
• responsive design

Main pages:

Dashboard
Tasks
Habits
Journal
Goals
Friends
Character
Lessons
Settings

------------------------------------------------

BACKEND REQUIREMENTS

Implement REST API with endpoints for:

auth
tasks
habits
journal
goals
friends
character
lessons
weather
ai assistant

------------------------------------------------

DATABASE

Use PostgreSQL.

Use Prisma schema.

Generate migrations automatically.

------------------------------------------------

PROJECT STRUCTURE

Create full production project structure.

Example:

/backend
/src
/modules
/auth
/tasks
/habits
/journal
/goals
/friends
/character
/ai
/weather

/frontend
/app
/components
/pages
/hooks
/store

/docker
/docker-compose.yml

/prisma
/schema.prisma

------------------------------------------------

AI TASK PARSER

Implement a function:

parseUserMessage(message)

Output:

{
completedTasks: []
newTasks: []
rescheduledTasks: []
}

Use OpenAI API with structured JSON output.

------------------------------------------------

DEPLOYMENT

Create:

Dockerfile
docker-compose
environment configs

Services:

frontend
backend
database
nginx

------------------------------------------------

SECURITY

Implement:

rate limiting
input validation
helmet
CORS
JWT protection

------------------------------------------------

FINAL RESULT

You must:

1. Generate the entire codebase
2. Create all directories and files
3. Implement backend
4. Implement frontend
5. Create database schema
6. Implement AI assistant
7. Implement subscriptions
8. Provide README with deployment instructions

The result must be production-ready.