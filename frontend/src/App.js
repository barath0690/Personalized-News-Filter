import React, { useEffect, useState } from "react";

function App() {

  const [news, setNews] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = () => {
    fetch("http://127.0.0.1:8000/news")
      .then((res) => res.json())
      .then((data) => setNews(data));
  };

  const searchNews = () => {

    if(query === ""){
      fetchNews();
      return;
    }

    fetch(`http://127.0.0.1:8000/search?query=${query}`)
      .then((res) => res.json())
      .then((data) => setNews(data));
  };

  return (

    <div style={{padding:40,fontFamily:"Arial",background:"#f5f5f5"}}>

      <h1>AI News Intelligence</h1>

      {/* SEARCH BAR */}

      <div style={{marginBottom:30}}>

        <input
          type="text"
          placeholder="Search news..."
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
          style={{
            padding:10,
            width:300,
            borderRadius:5,
            border:"1px solid #ccc"
          }}
        />

        <button
          onClick={searchNews}
          style={{
            padding:10,
            marginLeft:10,
            background:"#007bff",
            color:"white",
            border:"none",
            borderRadius:5
          }}
        >
          Search
        </button>

        <button
          onClick={fetchNews}
          style={{
            padding:10,
            marginLeft:10,
            borderRadius:5
          }}
        >
          Reset
        </button>

      </div>

      {/* NEWS LIST */}

      {news.map((n,i)=>(

        <div
          key={i}
          style={{
            background:"white",
            marginBottom:30,
            padding:20,
            borderRadius:8,
            boxShadow:"0px 2px 8px rgba(0,0,0,0.1)"
          }}
        >

          {/* IMAGE */}

          {n.urlToImage && (
            <img
              src={n.urlToImage}
              alt="news"
              style={{
                width:"100%",
                maxHeight:300,
                objectFit:"cover",
                borderRadius:8,
                marginBottom:15
              }}
            />
          )}

          {/* TITLE */}

          <h2>{n.title}</h2>

          {/* DESCRIPTION */}

          <p>{n.description}</p>

          {/* SOURCE */}

          <p>
            <b>Source:</b> {n.source.name}
          </p>

          {/* LINK */}

          <a href={n.url} target="_blank" rel="noreferrer">
            Read Full Article
          </a>

        </div>

      ))}

    </div>

  );
}

export default App;