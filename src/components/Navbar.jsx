import { NavLink, useLocation } from "react-router-dom"
import { FaUserAstronaut } from "react-icons/fa"
import "./Navbar.css"

function Navbar(){

  const location = useLocation()

  const menus = [
    {name:"Home", path:"/"},
    {name:"About", path:"/about"},
    {name:"Projects", path:"/projects"},
    {name:"Contact", path:"/contact"}
  ]

  return(

    <div className="navbar">

      <div className="logo">

        <FaUserAstronaut className="logo-icon"/>

        Portfolio

      </div>

      <div className="menu">

        {menus
          .filter(item => item.path !== location.pathname)
          .map(item => (

            <NavLink
              key={item.name}
              to={item.path}
              className="nav-item"
            >
              {item.name}
            </NavLink>

        ))}

      </div>

    </div>

  )

}

export default Navbar