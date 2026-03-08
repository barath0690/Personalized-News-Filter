# AI News Intelligence App

A hackathon-ready prototype that:
- Fetches news from NewsAPI
- Filters trusted sources
- Generates AI summaries
- Groups articles into topics
- Shows headlines in a React UI

## 1. Requirements

Install:

Python 3.10+
Node.js
MongoDB (optional for prototype)

## 2. Setup Backend

Open terminal:

cd backend

Create environment:

python -m venv venv
venv\Scripts\activate  (Windows)
source venv/bin/activate (Mac/Linux)

Install libraries:

pip install -r requirements.txt

Add your NewsAPI key in:
news_fetcher.py

Run server:

uvicorn main:app --reload

Server runs at:
http://127.0.0.1:8000/docs

## 3. Setup Frontend

Open new terminal:

cd frontend
npm install
npm start

Frontend runs at:
http://localhost:3000

## 4. Hackathon Demo Flow

1 Open homepage
2 Show trending headlines
3 Click headline
4 Display summary + source