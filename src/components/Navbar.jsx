import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                React Router Karyawan
            </div>

            <div className="menu">
                <NavLink to="/">Home</NavLink>

                <NavLink to="/karyawan">
                    Karyawan
                </NavLink>

                <NavLink to="/tentang">
                    Tentang
                </NavLink>

                <NavLink to="/dashboard">
                    Dashboard
                </NavLink>

                <NavLink to="/login">
                    Login
                </NavLink>
                
            </div>
        </nav>
    )
}

export default Navbar