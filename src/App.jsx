import "./App.css"
import React, { use, useState } from 'react'

const App = () => {
  const [search,setSearch]=useState("");
  const [result,setResult]=useState();
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);
  async function searchMovie(e){
    e.preventDefault();
    let api="1e2a624e";
    let url=`https://www.omdbapi.com/?apikey=${api}&s=${encodeURIComponent(search)}`;
    try{
      setLoading(true);
      const res=await fetch(url);
      if(!res.ok) throw new Error("Movie Not Found");
      const data=await res.json();
      setResult(data);
      console.log(data);
    }
    catch(err){
      setError(err.message)
    }
    finally{
      setLoading(false);
    }
  }
  return (
    <>
    <div className="container">
    <h1>Movie Search App</h1>
    <form onSubmit={searchMovie}>
      <input type="search" value={search} onChange={(e)=>{setSearch(e.target.value)}}/>
      <button>Search</button>
    </form>
    <div className="movie-List">
      {result && result.Search.map((val)=>(
        <div className="movie" key={val.imdbID}>
          <img src={val.Poster} alt={val.Title}/>
          <h1>name:{val.Title}</h1>
          </div>
      ))}
      </div>
    </div>
    </>
  )
}

export default App