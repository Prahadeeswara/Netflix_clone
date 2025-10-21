import React from 'react'
import './Player.css'
import back_arrow from '../../assets/back_arrow_icon.png'

const Player = () => {
  return (
    <div className='player'>
      <img src={back_arrow} alt="Back" />
      <iframe width="100%" height="100%" src="https://www.youtube.com/embed/watch?v=lpx2zFkapIk&t=6757s" title="Player" frameborder="0"  allowfullscreen></iframe>
    </div>
  )
}

export default Player 