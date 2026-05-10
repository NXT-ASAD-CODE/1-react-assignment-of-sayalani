import React from 'react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import User from './User.jsx'
import './App.css'
import Products from './Product.js'
import Routing from './Routing/Routing.jsx'

function App() {
  return (
    <div>
      <Routing />
      <Navbar />
      <h1 style={{ display: 'flex', textAlign: 'center', justifyContent: 'center' }}>My React Website</h1>
      <User name="Asad" age={25} education="BSc" />
      {
        Products.map((product) => (
          <div key={product.id}>
            <h2>{product.name}</h2>
            <p>Price: ${product.price}</p>
            <p>{product.description}</p>
          </div>
        ))
      }
      <Footer />
    </div>

  )
}

export default App