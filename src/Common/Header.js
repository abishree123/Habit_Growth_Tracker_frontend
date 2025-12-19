import { NavLink } from 'react-router-dom';
function Header() {
  //let [show,setShow]= useState(localStorage.getItem("auth"))
  return (
    <header className='header'>
      
     <img 
        src="https://tse1.mm.bing.net/th/id/OIP.9nrlMea8qLtTXTVnxdo5ZgHaHa?pid=Api&P=0&h=180"
        alt="logo"
      ></img>

        <div className='links'>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
          <NavLink to="/managehabits">Managehabits</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/progress">Progress</NavLink>
          <NavLink to="/reminder">Reminder</NavLink>
           <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
      </header>
  )
}
export default Header;