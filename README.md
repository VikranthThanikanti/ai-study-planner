# Explainable AI Personalized Study Plan Recommendation System

## Overview

The **Explainable AI Personalized Study Plan Recommendation System** is an intelligent learning platform that generates customized study plans based on student performance, learning behavior, and weak topics. The system uses Machine Learning techniques and Explainable AI principles to recommend topics and clearly justify why each recommendation is made.

This project aims to improve student learning efficiency by providing structured study schedules, progress tracking, and an AI-powered learning assistant.

---

## Key Features

• Personalized study plan generation
• Weak topic identification
• AI based performance analysis
• Explainable recommendations
• Student progress tracking
• AI chatbot for study assistance
• Secure login authentication
• Interactive dashboard
• Adaptive study recommendations

---

## System Architecture

Frontend → React.js
Backend → Spring Boot (Java)
AI Engine → Python (FastAPI + ML Models)
Database → PostgreSQL
Authentication → JWT Security

---

## Technology Stack

### Frontend

React.js
Tailwind CSS
Axios
Chart.js

### Backend

Java
Spring Boot
Spring Security
Spring Data JPA
Hibernate

### AI Module

Python
Scikit-learn
Pandas
NumPy
FastAPI

### Database

PostgreSQL

### Dev Tools

Git
GitHub
Docker (optional)
Postman

---

## Project Structure

study-ai-system

frontend/

backend/

ai-service/

database/

docs/

---

## Database Tables

Main tables used:

users
student_profile
study_plan
progress
chat_history
recommendations
subjects
topics

---

## Installation Guide

### Clone Repository

git clone https://github.com/yourusername/study-ai-system.git

cd study-ai-system

---

## Backend Setup (Spring Boot)

Install:

Java 17
Maven
PostgreSQL

Configure application.properties:

spring.datasource.url=jdbc:postgresql://localhost:5432/study_ai

spring.datasource.username=postgres

spring.datasource.password=yourpassword

Run:

mvn spring-boot:run

---

## AI Service Setup

Install dependencies:

pip install fastapi

pip install uvicorn

pip install scikit-learn

pip install pandas

Run:

uvicorn main:app --reload

---

## Frontend Setup

Install:

Node.js

Run:

npm install

npm start

---

## How System Works

Step 1:
Student registers and logs in.

Step 2:
System collects profile information.

Step 3:
Performance data is analyzed.

Step 4:
Weak areas are detected.

Step 5:
AI generates study plan.

Step 6:
Explainable AI gives reasoning.

Step 7:
Dashboard displays progress.

Step 8:
Plan adapts based on progress.

---

## Explainable AI Component

The system provides transparency by explaining:

Why a topic is recommended

Difficulty level selection

Priority ranking logic

Learning gap detection

Confidence score of recommendation

---

## Future Enhancements

Mobile application

Voice assistant

Gamification system

Teacher dashboard

Auto quiz generator

PDF notes generator

AI exam preparation mode

Cloud deployment

---

## Security Features

JWT Authentication

Password encryption

Input validation

Role based access

API security

---

## Testing

Backend testing → JUnit

API testing → Postman

AI testing → Model accuracy testing

Frontend testing → Manual testing

---

## Use Cases

College students

Competitive exam aspirants

Self learners

Online education platforms

EdTech platforms

---

## Contribution

Contributions are welcome.

Fork the repository.

Create a feature branch.

Commit changes.

Submit pull request.

---

## License

This project is developed for educational and research purposes.

---

## Author

Vikranth

Final Year Project

AI Based Study Planner System

---

## Project Goal

The goal of this project is to demonstrate how Artificial Intelligence and Software Engineering can be combined to build intelligent education systems that improve learning outcomes.

---

## Contact

For queries:

GitHub: https://github.com/yourusername

Email: [your-email@example.com](mailto:your-email@example.com)

---
