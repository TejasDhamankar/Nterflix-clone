import React, { useEffect, useRef, useState } from 'react'
import "./TitleCards.css"
import { Link } from 'react-router-dom';

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3YmFiMWYzNDIwZGFmZWMxNzY2MDZkMWFjYjQxZDI4YSIsIm5iZiI6MTc1NDQ1MTEyMi41MjcsInN1YiI6IjY4OTJjY2IyY2E2M2E5NTMwNWZmZDBlYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.yLb8MVS15BXGXU7DVJ39WVUL1UGBfibELga6NStw2a8'
  }
};
const TitleCards = ({title,category}) => {
  const [apiData, setApiData] = useState([]);
 const cardsRef = useRef(); //we are doing this for scrolling using the mouse wheel

  function handlewheel(event){
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(()=>{
     fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results))
    .then(res => console.log(res))
    .catch(err => console.error(err));
    cardsRef.current.addEventListener("wheel",handlewheel);
 },[])


return (
    <div className='title-cards'>
      <h2>{title ? title:"Popular on Netflix"}</h2>
      <div className="cards-list" ref={cardsRef}>
        {apiData.map((card,index)=>{
          return<Link to={`/player/${card.id}`} className='card' key={index}>
            <img src={`https://image.tmdb.org/t/p/w500/`+card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCards;
