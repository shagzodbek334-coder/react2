import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <>
            <nav>
                <div className="logo">
                    <Link className='logo'>Yogi</Link>

                </div>
                <ul><Link to={"/"}>Home</Link>
                    <Link to={"/bit"}>Pricing</Link>
                    <Link to={"/about"}>About Us</Link>
                    <div className="btnns">
                        <button className="login">
                            Login
                        </button>
                        <button className="sign">
                            Sign Up

                        </button>
                    </div>
                </ul>
            </nav>



        </>
    )
}

export default Navbar