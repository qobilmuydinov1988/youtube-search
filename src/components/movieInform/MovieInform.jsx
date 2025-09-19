import React from 'react'
import "./moviEInform.css"
function MovieInform({initialData}) {
  console.log(initialData)
  return (
    <div className='movie-inform text-uppercase'>
        <h3>Barcha kinolar soni: <span style={{color:'red'}}>{initialData.length}</span></h3>
        <p>Korilgan kinolar soni:</p>
    </div>
  )
}

export default MovieInform