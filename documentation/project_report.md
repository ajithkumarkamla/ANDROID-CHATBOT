# Project Report: Android Intelligent Chatbot (AI Banking Assistant)

## 1. Project Overview
The **Android Intelligent Chatbot** is a state-of-the-art AI-driven application designed to provide instantaneous, 24/7 customer support within the banking domain. Built using the Python/Django framework for the backend and React for a modern, responsive frontend, the system leverages Natural Language Processing (NLP) to understand user queries and deliver relevant information regarding account balances, loan inquiries, and general support.

---

## 2. System Architecture
The application follows a standard Client-Server architecture:

### 2.1 Backend (Python & Django)
- **Framework**: Django REST Framework (DRF).
- **Database**: SQLite (Development) / PostgreSQL (Production ready).
- **Core Components**:
    - `api/views.py`: Handles API requests and orchestrates the NLP process.
    - `api/nlp_engine.py`: A regex-based NLP engine for intent classification.
    - `api/models.py`: Defines the context-aware Conversation and Message schemas.

### 2.2 Frontend (React & Vite)
- **Framework**: React with Vite for fast builds.
- **Styling**: Modern CSS with glassmorphism effects.
- **State Management**: React Hooks (useState/useEffect) and Context API.

---

## 3. NLP Engine & Workflow
The chatbot employs a logic-driven NLP engine to process user input:

### 3.1 Interaction Flowchart
![Chatbot Flowchart](file:///d:/COLLEGE%20PROJECT/ANDROID%20CHATBOT%20-7/documentation/chatbot_flowchart.png)

```mermaid
graph TD
    A[User Input/Text] --> B[NLP Preprocessing]
    B --> C{Intent Matching}
    C -->|GREETING| D[Welcome Message]
    C -->|CHECK_BALANCE| E[Balance Statement]
    C -->|LOAN_ENQUIRY| F[Loan Interest Rates]
    C -->|HELP| G[Assistance Menu]
    C -->|UNKNOWN| H[Fallback Response]
    D --> I[Store in History]
    E --> I
    F --> I
    G --> I
    H --> I
    I --> J[Display to User]
```

---

## 4. Key Features
- **Real-time Interaction**: Instant responses with low latency.
- **Context Management**: Tracks conversation history to maintain logical flow.
- **Professional UI**: Premium aesthetic designed for mobile and web views.
- **Secure Architecture**: RESTful endpoints with user authentication support.

---

## 5. Technology Stack Summary
| Component | Technology |
| :--- | :--- |
| **Language** | Python 3.x |
| **Web Framework** | Django / DRF |
| **Frontend Library** | React |
| **Tooling** | Vite, NPM |
| **Database** | SQLite3 |
| **NLP** | Regular Expressions (Patterns & Intents) |

---

## 6. Project Dependencies

### 6.1 Backend Dependencies (Python/Django)
- **Django (5.1.5)**: The primary web framework.
- **Django REST Framework (3.15.2)**: For building the API.
- **Django CORS Headers (4.6.0)**: To handle Cross-Origin Resource Sharing.
- **Requests (2.32.3)**: For making HTTP requests.
- **SQLParse (0.5.3)**: For SQL formatting and parsing.

### 6.2 Frontend Dependencies (React)
- **React (19.2.0)**: UI library.
- **Axios (1.13.2)**: For API calls.
- **Framer Motion (12.27.0)**: For smooth animations.
- **Lucide React (0.562.0)**: For modern iconography.
- **React Router Dom (7.12.0)**: For client-side routing.

---

## 7. Installation & Prerequisites
To run this project locally, ensure you have the following installed:
- **Python 3.10+**
- **Node.js 18+**
- **NPM or Yarn**

1. **Backend Setup**:
   ```bash
   pip install django djangorestframework django-cors-headers requests
   python manage.py migrate
   python manage.py runserver
   ```

2. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## 8. Conclusion
This project demonstrates the effective integration of Python-based intelligence with modern web technologies. It serves as a robust foundation for building industrial-grade AI assistants that can be scaled to support voice recognition, machine learning models, and multi-channel deployment (Android, iOS, Web).
