# Datastraw Support CRM

A full-stack web application for managing customer support tickets, built as an assessment for the Datastraw AI/Tech Internship.

## Features
- **Create Tickets**: Customers can open new support requests.
- **List Tickets**: View all tickets with a clean UI.
- **Search & Filter**: Search across names, emails, and subjects. Filter by Open, In Progress, or Closed status.
- **Ticket Details**: View detailed ticket information and full interaction history.
- **Notes System**: Agents can append notes to tickets to track progress.

## Tech Stack
- **Frontend:** React (v19), Vite, Tailwind CSS (v4)
- **Backend:** Python, FastAPI, SQLAlchemy, Pydantic
- **Database:** SQL Server (SSMS) via pyodbc (with SQLite fallback)

---

## Local Setup Instructions

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the required Python packages:
   ```bash
   pip install -r requirements.txt
   ```
3. Set up your environment variables:
   - Copy `.env.example` to `.env` inside the `backend` folder.
   - Update the `DATABASE_URL` with your SQL Server connection string.
4. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   *The API will be running at `http://localhost:8000`*

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the Node packages:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will be running at `http://localhost:5173`*
