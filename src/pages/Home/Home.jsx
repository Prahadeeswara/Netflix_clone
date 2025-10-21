import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import hero_banner from '../../assets/hero_banner.jpg'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'
const Home = () => {
  return (
    <div className='home'>
      <Navbar />
      <div className="hero">
        <img src={hero_banner} alt="banner" className='banner-img' />
        <div className="hero-caption">
          <img src={hero_title} alt="title" className='caption-img' />
          <p>Watch the latest movies and TV shows</p>
          <div className="hero-btns">
            <button><img className='btn' src={play_icon} alt="btn" />Play</button>
            <button><img className='btn dark-btn' src={info_icon} alt="btn dark-btn" />More Info</button>
          </div>
          <TitleCards />
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"} category={"get-chart-rankings"}/>  
        <TitleCards title={"Trending Now"} category={"get-persisted-metadata"}/>
        <TitleCards title={"Top Rated"} category={"get-most-popular"}/>
        <TitleCards title={"Action Movies"} category={"get-awards-full"}/>
        <TitleCards title={"Comedies"} />
        <TitleCards title={"Horror Movies"} />
        <TitleCards title={"Romantic Movies"} />
        <TitleCards title={"Documentaries"} />
      </div>
      <Footer />
    </div>
  )
}

export default Home