import './App.css'
import { NavLink, Outlet } from 'react-router-dom'


function App() {


 return(
  <>
    <nav>
          <NavLink to="/" className="a">DRAGONBALL</NavLink>
          <NavLink to = "/about" className="a">NARUTO</NavLink>
          <NavLink to = "/contact" className="a">ONE PIECE</NavLink>
    </nav>

    <Outlet/>
    </>
  )
}

export default App
