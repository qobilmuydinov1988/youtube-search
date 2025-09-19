import React, { useState } from 'react'
import "./addForm.css"
let nextId = 3
function MovieAddForm({handleAddMovie}) {
  const [movieName, setMovieName] = useState('')
  const [movieViews, setMovieViews] = useState('')
  function handleSubmit(e){
    e.preventDefault();
    if(movieName ==='' || movieViews ===''){
      alert('Please enter your inform')
      return;
      
    }
    
    let newMovie = {
      id:++nextId,
      name: movieName,
      viewCount: movieViews,
      popular:false

    }
    function handleClearAddMovie(){
      setMovieName('')
      setMovieViews('')
    }
    console.log(newMovie)
    handleAddMovie(newMovie);
    handleClearAddMovie();

  }

  
  
  
  return (
    <div className='add-form'>
        <h3>Yangi kino qoshish</h3>
        <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Qanday kino?' value={movieName} onChange={(e)=>{setMovieName(e.target.value)}}/>
        <input type="number" placeholder='Necha marotaba korilgan' value={movieViews} onChange={(e)=>{setMovieViews(e.target.value)}}/>
        <button>Qoshish</button>
        </form>
    </div>
  )
}

export default MovieAddForm