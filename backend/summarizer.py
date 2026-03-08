from transformers import pipeline

summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

def summarize(text):
    if not text:
        return ""
    text = text[:1000]
    result = summarizer(text, max_length=60, min_length=20, do_sample=False)
    return result[0]["summary_text"]