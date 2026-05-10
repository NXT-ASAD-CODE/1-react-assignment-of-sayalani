import React from 'react'
import { Link } from 'react-router-dom'

function Contact() {
  return (
    <div>Contact
    <Link to="/Home">Home</Link>
    <Link to="/About">About</Link>
    <Link to="/Contact">Contact</Link>
    </div>
  )
}

export default Contact