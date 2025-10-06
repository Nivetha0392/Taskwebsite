import {Link} from 'react-router-dom'
import "./App.css"

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1 className="logo">Task Site</h1>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/Counter">Counter</Link></li>
        <li><Link to="/List">List</Link></li>
        <li><Link to="/Toggletext">Toggletext</Link></li>
        <li><Link to="/Textinput">Textinput</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
