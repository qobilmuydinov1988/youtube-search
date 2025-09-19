import React, { useEffect, useState } from 'react'
import "./app.css"
import '../movieInform/MovieInform'
import MovieInform from '../movieInform/MovieInform'
import MovieSearch from '../movieSearch/MovieSearch'
import '../movieList/MovieList'
import MovieList from '../movieList/MovieList'
import MovieAddForm from '../movieAddForm/MovieAddForm'
function App() {
  const initialList = [
   { id: 1, name:'The Dark Knight', viewCount: 985, popular:true},
   {id: 2, name: 'Angry Men', viewCount:856, popular:false}, 
   {id: 3, name: 'The Lord of the Rings', viewCount:776, popular:false}
  ]
  const [data, setData] = useState(initialList)
  const [initialData, setInitialData] = useState(initialList)
 const [activeButton, setActiveButton] = useState('all')
 
  console.log(initialData)
function changeViewsNumber(val, id){
  let changedViews
setData(
 changedViews =  data.map((item)=>{
    if(item.id==id){
 return {...item, viewCount:val}
    }

    else{
      return item
    }
    }))

     setInitialData(changedViews)
  }

    function handleAddMovie(newObj){
      setData(
        [...data, newObj]
      )
      setInitialData([...initialData, newObj])
    }
    function handleDelet(id){
      let deletedMovie
      setData(
         deletedMovie = data.filter((item)=>{
          return id!==item.id
        })

      )
      setInitialData(deletedMovie)

    }

    
    function handleFilterMovies(name){
      setActiveButton(name)
      
      if(name==="all"){
        setData(initialData)

      }
      else if(name==="popular"){
        setData(
          initialData.filter((item)=>{
            return item.popular
          })
        )

      }
      else if(name==="mostViws"){
        setData(
          initialData.filter((item)=>{
            return item.viewCount>800
          })
        )

      }

    }
    function changeStatus(id){
      let newItem;
      setData(
       newItem = data.map((item)=>{
          if(id===item.id){
            return {...item, popular: !item.popular}
          }
          else{
            return item
          }
        })
      )
      setInitialData(newItem)
    }

  return (
    <div className='app'>
      <MovieInform initialData={initialData}/>
      <MovieSearch activeButton={activeButton} data={data} setData={setData} initialData={initialData} handleFilterMovies={handleFilterMovies}/>
      <MovieList movies={data} changeViewsNumber={changeViewsNumber} handleDelet={handleDelet} changeStatus={changeStatus}/>
      <MovieAddForm handleAddMovie={handleAddMovie}/>
    </div>
  )
}

export default App