import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# Load variables from .env file
load_dotenv()

# Set this to your SQL Server connection string
# Example for Windows Authentication:
# DATABASE_URL = "mssql+pyodbc://@localhost/TicketDB?driver=ODBC+Driver+17+for+SQL+Server"
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./tickets.db") # Fallback to SQLite for now

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
