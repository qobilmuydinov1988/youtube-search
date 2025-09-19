import React, { useCallback, useRef, useState } from "react";
import "./movieSearch.css";
function MovieSearch({ data, setData, initialData, handleFilterMovies, activeButton }) {
  const [searchValue, setSearchValue] = useState("");
  const buttons = [
    { id: 1, title: "Barcha kinolar", name: "all" },
    { id: 2, title: "Mashxur kinolar", name: "popular" },
    { id: 3, title: "Eng kop korilgan kinolar", name: "mostViws" },
  ];
console.log(activeButton)
  function handleSearch(e) {
    let val = e.target.value;
    setSearchValue(val);

    let newData = initialData.filter(({ name }) => {
      return name.toLowerCase().indexOf(val.toLowerCase()) > -1;
    });
    if (newData.length == 0) {
      setData(initialData);
    } else {
      setData(newData);
    }
  }

  return (
    <div className="search p-4">
      <input
        type="text"
        className="movie-search mt-4"
        placeholder="kinolarni qidirish"
        onChange={handleSearch}
        value={searchValue}
      />
      <div className="container d-flex justify-content-start">
        <div className="input-group mt-4">
          {buttons.map((button) => (
            <input key={button.id} onClick={()=>{handleFilterMovies(button.name)}}
              type="button"
              value={button.title}
              name={button.name}
              className={button.name===activeButton ? 'btn btn-dark' : 'btn btn-outline-dark'}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieSearch;
