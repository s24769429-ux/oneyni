import React, { useEffect, useState } from 'react'
import './App.css'

const Pro = () => {
  const[loading, setLoading]=useState(false)
  const[error,setError]=useState(null)
  const [data,setData]=useState([]);

  const [number, setNUMBER] = useState(0)
  const [number1, setNUMBER1] = useState(0)
  const [number2, setNUMBER2] = useState(0)
  const getData = ()=>{
    setLoading(true);
    setError("");

    fetch("https://698c128c21a248a27360636a.mockapi.io/house")
    .then(res=>{
      if(res.ok){
        return res.json();
      }else{
        setLoading(false);
        setError("Malumot olishda xatolik");
        return null;
      }
    })
    .then(data=>{
      if(data){
        setLoading(false);
        setData(data);
      }
    })
  }

  useEffect(()=>{
    getData();
  },[])

  if (loading) {
    return (
 <center>
<div class="loader">
  <div class="loading-text">
    Loading<span class="dot">.</span><span class="dot">.</span
    ><span class="dot">.</span>
  </div>
  <div class="loading-bar-background">
    <div class="loading-bar">
      <div class="white-bars-container">
        <div class="white-bar"></div>
        <div class="white-bar"></div>
        <div class="white-bar"></div>
        <div class="white-bar"></div>
        <div class="white-bar"></div>
        <div class="white-bar"></div>
        <div class="white-bar"></div>
        <div class="white-bar"></div>
        <div class="white-bar"></div>
        <div class="white-bar"></div>
      </div>
    </div>
  </div>
</div>

 </center>
    )
  }
  if(error) return <h1>Error</h1>

  return (
    <div>
 <center><h2>The Best Cities</h2></center>
 <div className="ota">
{data.map((user)=>(
        <div key={user.id} className="bola">
          <h4>{user.city}</h4>
          <div className="dod">
    <p className='wow1'>{number}</p>
    <button className='bloc1' onClick={() => setNUMBER(number + 1)}>+1</button>
    <button className='bloc1' onClick={() => setNUMBER(0)}>delete</button>
  </div>
          <img src={user.image} alt="" />
          <p>{user.price}</p>
        </div>
      ))}
</div>

    </div>
  )
}

export default Pro
