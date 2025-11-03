import React from 'react';
import "./navbar.css";

export const Navbar = () => {
  return (
    <header>
        <div className="container fluid">
            <nav className="nav">
                <a>
                    {/* <img src="./" alt="" aria-label="brand" /> */}
                    SS
                </a>
                <ul>
                    <li>
                        <a href="#home">Home</a>
                    </li>
                    <li>
                        <a href="#home">About</a>
                    </li>
                    <li>
                        <a href="#home">Projects</a>
                    </li>
                    <li>
                        <a href="#home">Contact</a>
                    </li>
                </ul>
            </nav>
        </div>
    </header>
  )
}
