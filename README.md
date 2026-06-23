# BlueHire – AI-Powered Job Portal for Blue-Collar Workers

## Overview

BlueHire is an intelligent workforce management platform designed to connect blue-collar workers with employers through a modern digital ecosystem. The platform simplifies recruitment, workforce discovery, and resource sharing by integrating Artificial Intelligence, job management, and equipment rental services into a single application.

The system enables workers to create professional profiles, search and apply for jobs, while employers can post vacancies, discover skilled workers, receive AI-powered recommendations, and manage hiring activities efficiently.

---
## Screenshots

### Homepage

![Homepage](screenshots/Homepage.png)

### AI Chatbot Assistant

![AI Chatbot](screenshots/AI_chatbot.png)

### AI Worker Recommendation System

![AI Recommendation](screenshots/AI_Recommendation.png)

### Employer Dashboard

![Employer Dashboard](screenshots/Employer_dashboard.png)

### Worker Dashboard

![Worker Dashboard](screenshots/Worker_dashboard.png)

### Tool Rental System

![Tool Rental](screenshots/Tools_rental.png)

---

## Key Features

### User Authentication & Access Control

* Secure User Registration and Login
* Mobile OTP Authentication
* Password Encryption
* Role-Based Access Control
* Worker, Employer, and Admin Portals

---

### Worker Management

Workers can:

* Create and update professional profiles
* Add skills and experience
* Specify preferred work locations
* Browse available jobs
* Search jobs using filters
* Apply for jobs
* Track application history

---

### Employer Management

Employers can:

* Create company profiles
* Post and manage jobs
* Review applications
* Discover skilled workers
* Receive AI-based worker recommendations
* Manage hiring activities

---

### AI-Based Worker Recommendation System

BlueHire incorporates a machine learning-based recommendation engine that matches workers with employer requirements.

#### Technologies Used

* Scikit-Learn
* TF-IDF Vectorization
* Cosine Similarity

#### Functionality

* Analyzes worker skills and job requirements
* Calculates similarity scores
* Recommends suitable workers
* Improves recruitment efficiency

---

### AI Chatbot Assistant

The platform includes an integrated AI assistant designed to support users.

#### Capabilities

* Platform guidance
* Job search assistance
* Worker discovery assistance
* Tool rental assistance
* User support and navigation

#### Technologies

* Python
* Hugging Face API Integration
* Natural Language Processing Concepts

---

### Tool Rental System

BlueHire extends beyond recruitment by providing a dedicated equipment rental module.

#### Features

* Tool listing and management
* Tool availability tracking
* Equipment rental requests
* Rental duration management

#### Supported Equipment

* Electrical Tools
* Plumbing Equipment
* Construction Tools
* Welding Equipment
* Industrial Machinery

---

### Job Management System

* Job Posting
* Job Search
* Skill-Based Filtering
* Location-Based Filtering
* Application Tracking
* Recruitment Workflow Management

---

### Voice Assistance

To improve accessibility for users:

* English Voice Support
* Hindi Voice Support
* Browser Speech Synthesis Integration
* Simple User Guidance

---

### Admin Dashboard

Administrators can:

* Monitor platform activity
* Manage users
* Manage jobs
* View application statistics
* Track system usage

---

## System Architecture

```text
Users
│
├── Workers
├── Employers
└── Administrators
      │
      ▼
Frontend (HTML, CSS, Bootstrap, JavaScript)
      │
      ▼
Flask Application Layer
      │
      ├── Authentication Module
      ├── Worker Module
      ├── Employer Module
      ├── Admin Module
      ├── Tool Rental Module
      ├── AI Recommendation Engine
      └── AI Chatbot Assistant
      │
      ▼
SQLite Database
```

---

## Technology Stack

### Frontend

* HTML5
* CSS3
* Bootstrap 5
* JavaScript
* Material Icons

### Backend

* Python
* Flask
* Flask-Login
* Flask-SQLAlchemy

### Database

* SQLite

### Machine Learning & AI

* Scikit-Learn
* TF-IDF Vectorizer
* Cosine Similarity
* Hugging Face Integration

---

## Project Structure

```text
BlueHire/
│
├── app.py
├── requirements.txt
│
├── bluehire/
│   ├── auth/
│   ├── worker/
│   ├── employer/
│   ├── admin/
│   ├── ai/
│   │   └── assistant.py
│   ├── models.py
│   ├── templates/
│   ├── static/
│   └── __init__.py
│
├── instance/
│   └── bluehire.db
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/BlueHire.git
cd BlueHire
```

### Create Virtual Environment

```bash
python -m venv venv
```

#### Windows

```bash
venv\Scripts\activate
```

#### Linux/macOS

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Running the Application

```bash
python app.py
```

Application URL:

```text
http://127.0.0.1:5000
```

---

## Major Enhancements Implemented

Compared to the initial version, the following modules and improvements were implemented:

* AI Worker Recommendation Engine
* AI Chatbot Assistant
* Tool Rental Management System
* Improved Employer Dashboard
* Improved Worker Dashboard
* OTP Authentication
* Voice Assistance
* Enhanced User Interface
* Better Search and Filtering
* Improved Accessibility Features

---

## Future Enhancements

* Online Payment Integration
* Resume Analysis using AI
* AI Job Recommendation for Workers
* Mobile Application
* Real-Time Notifications
* Cloud Deployment
* Multi-Language Expansion

---
## Project Contributions

The current version of BlueHire extends the core job portal functionality with several advanced features focused on intelligent recruitment, accessibility, and workforce management.

### Enhancements Implemented

- AI-Based Worker Recommendation System using TF-IDF and Cosine Similarity
- AI Chatbot Assistant for user guidance and support
- Tool & Equipment Rental Management Module
- Enhanced Worker Dashboard
- Enhanced Employer Dashboard
- Voice Assistance in English and Hindi
- Improved User Interface and User Experience
- Advanced Job Search and Filtering
- Role-Based Access Control and OTP Authentication
---
## Team Members

### Project Title

**BlueHire – AI-Powered Job Portal for Blue-Collar Workers**

### Developed By

* Arshin Joseph Mathew
* Naveen Thomas
* Vasudev K V

### Department

B.Tech Artificial Intelligence & Data Science

### University

APJ Abdul Kalam Technological University (KTU)

---

## License

This project was developed as an academic mini-project for educational and research purposes.
