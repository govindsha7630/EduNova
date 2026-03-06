import React, { useRef } from 'react'
import './VideoPlayer.css'
import video from '../../assets/campus.mp4'

const VideoPlayer = ({ playState, setPlayState }) => {

  const player = useRef(null)
  const videoRef = useRef(null)

  const closePlayer = (e) => {
    if (e.target === player.current) {
      videoRef.current.pause()   // pause video
      videoRef.current.currentTime = 0 // reset video to start
      setPlayState(false)
    }
  }

  return (
    <div
      className={`video-player ${playState ? '' : 'hide'}`}
      ref={player}
      onClick={closePlayer}
    >
      
      <video ref={videoRef} src={video} autoPlay controls ></video>
      <h1>Campus Tour <p>click outside of video to close</p></h1>
    </div>
  )
}

export default VideoPlayer