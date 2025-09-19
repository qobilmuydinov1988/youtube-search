import React, { useState } from 'react'
import "./movieList.css"
function MovieList({movies, changeViewsNumber,handleDelet, changeStatus}) {
  
       
  return (
    <ul className='list'>
        {
            movies.map((movie)=>{
                return (
                    <li className='list-item d-flex justify-content-between' key={movie.name}>
                        <ListItem changeViewsNumber={changeViewsNumber} movie={movie} handleDelet={handleDelet} changeStatus={changeStatus}/>
                    </li>
                )
            })
        }

    </ul>
  )
}
export default MovieList

function ListItem({changeViewsNumber, movie, handleDelet, changeStatus}){


   /* const [isPopular, setIspopular] = useState(movie.popular)*/
    const [like, setLike] = useState(false)
    /*const [views, setViews] = useState(viewCount)*/

    return(
    <>
    <span className={`movie-label ${movie.popular && 'favourite'}`} onClick={()=>{setLike(!like)}}>{movie.name}</span>
    <input type="number" name="" className='movie-number' value={movie.viewCount} onChange={(e)=>{changeViewsNumber(e.target.value, movie.id)}} />
    <span className="icon">
        <button className='status' onClick={()=>{changeStatus(movie.id)}}>
            <i className="fa-solid fa-video"></i></button>
        <button className='delet' onClick={()=>{handleDelet(movie.id)}}>
            <i className="fa-solid fa-trash"></i>
        </button>
        <i className={`fa-solid fa-star ${like && "my-star"}`}></i>
        </span>
    
    </>)
}
