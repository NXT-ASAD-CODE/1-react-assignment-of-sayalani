import './App.css'

function Navbar() {
  return (
    <div>
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px' }}>
        <img width={50} height={50} style={{borderRadius:100}} src="https://asadkhan432.surge.sh/IMAGES/a.jpeg" alt="Logo" />
        <ul  style={{ listStyle: 'none', gap: '20px', display: 'flex', margin: 0, padding: 0 }}>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar