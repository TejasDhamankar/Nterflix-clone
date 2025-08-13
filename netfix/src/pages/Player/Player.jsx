import React, { useEffect, useState } from 'react'
import "./Player.css"
import back_arrow_icon from "../../assets/back_arrow_icon.png"
import { useNavigate, useParams } from 'react-router-dom'


const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3YmFiMWYzNDIwZGFmZWMxNzY2MDZkMWFjYjQxZDI4YSIsIm5iZiI6MTc1NDQ1MTEyMi41MjcsInN1YiI6IjY4OTJjY2IyY2E2M2E5NTMwNWZmZDBlYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.yLb8MVS15BXGXU7DVJ39WVUL1UGBfibELga6NStw2a8'
  }
};

const Player = () => {

const navigate = useNavigate();
const{id} = useParams();

const[apiData,setApiData]= useState({
  name:"",
  key:"",
  published_at:"",
  typeof:""
});

  
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results[0]))
    .catch(err => console.error(err));
  },[])

  return (
    <div className='player'>
        <img onClick={()=>navigate("/")} src={back_arrow_icon} alt="" />
        <iframe width="90%" height="90%" 
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title="trailer" frameBorder="0" allowFullScreen>
        </iframe>

        <div className="player-info">
          <p>{apiData.published_at.slice(0,10)}</p>
          <p>{apiData.name}</p>
          <p>{apiData.typeof}</p>

        </div>
    </div>
  )
}

export default Player;
