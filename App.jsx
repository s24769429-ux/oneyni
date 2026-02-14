import React, { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom' 
import './App.css'
import img from './img.jpg'
import bola from './oy-bola.png'
import Pro from './Pro'

const Home = () => {
  const benefits = [
    { title: "Expert Guidance", description: "Benefit from our team's seasoned expertise for a smooth buying experience" },
    { title: "Personalized Service", description: "Our services adapt to your unique needs, making your journey stress-free" },
    { title: "Transparent Process", description: "Stay informed with our clear and honest approach to buying your home" },
    { title: "Exceptional Support", description: "Providing peace of mind with our responsive and attentive customer service" }
  ]

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);

  const [number, setNUMBER] = useState(0)
  const [number1, setNUMBER1] = useState(0)
  const [number2, setNUMBER2] = useState(0)

  const getData = () => {
    setLoading(true);
    setError("");
    fetch("https://698c128c21a248a27360636a.mockapi.io/house")
      .then(res => res.ok ? res.json() : Promise.reject("Xatolik"))
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      })
  }

  useEffect(() => {
    getData();
  }, [])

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
 
  
  if (error) return <h1>Error</h1>

  return (
    <>
      <div className="ful">
        <h1 className='Find'>Find Your Dream Home</h1>
        <br />
        <p className='our'>Explore our curated selection of exquisite properties meticulously tailored to your unique dream home vision</p>
        <button className='sing-u'><center><p className='Sign-up'>Sign up</p></center></button>
      </div>

      <center>
        <nav className='fucher'>
          <input className='inp-ltp' type="text" placeholder='Location' />
          <input className='inp-ltp' type="text" placeholder='Type' />
          <input className='inp-ltp' type="text" placeholder='Price Range' />
          <button className='sing-u1'><center><p className='Sign-up'>Sign up</p></center></button>
        </nav>
      </center>

      <div className="fucher1">
        <div className="m"><img src={img} height="300px" className='border' alt="house" /></div>
        <div className="m1">
          <h2 className='dola'>We Help You To Find Your Dream Home</h2>
          <p className='bekor'>From cozy cottages to luxurious estates...</p>
          <div className="bekorche">
            <h1>8K+</h1><h1>6K+</h1><h1>2K+</h1>
          </div>
        </div>
      </div>

      <center>
        <h1 className='cent'>Why Choose Us</h1>
        <p className='centm'>Elevating Your Home Buying Experience...</p>
      </center>

      <div className="benefits-section">
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      <center><h1>Our Popular Residences</h1></center>
      <div className="ibaydilla">

<div className="ibaydi">
  <img src={bola} className="gol" alt="home" />
  <div className="dod">
    <p className='wow1'>{number}</p>
    <button className='bloc1' onClick={() => setNUMBER(number + 1)}>+1</button>
    <button className='bloc1' onClick={() => setNUMBER(0)}>delete</button>
  </div>
</div>

<div className="ibaydi">
  <img src={bola} className="gol" alt="home" />
  <div className="dod">
    <p className='wow1'>{number1}</p>
    <button className='bloc1' onClick={() => setNUMBER1(number1 + 1)}>+1</button>
    <button className='bloc1' onClick={() => setNUMBER1(0)}>delete</button>
  </div>
</div>

<div className="ibaydi">
  <img src={bola} className="gol" alt="home" />
  <div className="dod">
    <p className='wow1'>{number2}</p>
    <button className='bloc1' onClick={() => setNUMBER2(number2 + 1)}>+1</button>
    <button className='bloc1' onClick={() => setNUMBER2(0)}>delete</button>
  </div>
</div>


</div>
<h1 className='nakon'>What People Say About Dwello</h1>

<div className="ota">
{data.map((user)=>(
        <div key={user.id} className="bola">
          <h4 className='topbro'>{user.city}</h4>
          <img src={user.image} alt="" />
          <p>{user.price}</p>
        </div>
      ))}
</div>

    </>
  )
}

const App = () => {
  return (
    <div>
      <nav className='navbar'>
        <div className="navbola">
          <h3>Dwello</h3>
        </div>
        <div className="navbola1">
        <Link to="/" className='ishla' style={{ textDecoration: 'none', color: 'inherit' }}>Home</Link>
      <Link to="/products" className='ishla' style={{ textDecoration: 'none', color: 'inherit' }}>Products</Link>
      <a href="#agents" className='ishla' style={{ textDecoration: 'none', color: 'inherit' }}>Agents</a>
      <a href="#home" className='ishla' style={{ textDecoration: 'none', color: 'inherit' }}>Contact</a>
        </div>
        <div className="navbola2">
          <button className='sing'><center><p className='Sign-up'>Sign up</p></center></button>
        </div>
      </nav>

     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Pro />} />
      </Routes>
    </div>
  )
}

export default App