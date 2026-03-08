import requests

API_KEY = "9c11df86635b4e9aad51d352da707f62"

def get_news():
    url = f"https://newsapi.org/v2/top-headlines?language=en&pageSize=20&apiKey={API_KEY}"
    r = requests.get(url)
    data = r.json()
    return data.get("articles", [])