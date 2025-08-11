import React from "react";
import "./nav.css";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';



function Navigation(){
    return (
        <>
            <nav className="nav-bar">
                <div className="logo">
                    <div className="logo-img">
                        <FavoriteBorderIcon />
                    </div>
                    <span>VitaDoc</span>
                </div>
                <div className="main-content">
                    <div className="contents">
                        <a href="#">Features</a>
                    </div>
                    <div className="contents">
                        <a href="#">Find Doctor</a>
                    </div>
                    <div className="contents">
                        <a href="#">Pricing</a>
                    </div>
                    <div className="contents">
                        <a href="#">About</a>
                    </div>
                </div>

                <div className="sign-out">
                    <div className="sign-out-content">
                        <span><a href="#">Dashboard</a></span>
                        <div className="sign-logo">
                            <PersonOutlineIcon />
                        </div>
                    </div>
                    <div className="sign-out-content">
                        <span><a href="#">Sign-Out</a></span>
                        <div className="sign-logo">
                            <LogoutIcon />
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );

}

export default Navigation;