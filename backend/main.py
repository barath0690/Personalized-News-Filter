from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from news_fetcher import get_news
from filter import filter_news

# CREATE APP FIRST
app = FastAPI()

# ENABLE CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# GET ALL NEWS
@app.get("/news")
def news():
    articles = get_news()
    filtered = filter_news(articles)
    return filtered


# SEARCH NEWS
@app.get("/search")
def search_news(query: str):

    articles = get_news()

    results = []

    for article in articles:

        title = article.get("title", "").lower()
        description = article.get("description", "").lower()
        content = article.get("content", "").lower()

        if query.lower() in title or query.lower() in description or query.lower() in content:
            results.append(article)

    return results