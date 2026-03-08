trusted_sources = [
    "BBC News",
    "Reuters",
    "Associated Press",
    "Bloomberg",
    "CNN",
    "The Guardian",
    "Al Jazeera English",
    "ABC News"
]

def filter_news(articles):
    result = []
    for a in articles:
        source = a.get("source", {}).get("name")

        # allow article if it has title and source
        if a.get("title") and source:
            result.append(a)

    return result