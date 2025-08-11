import React from "react";
import "./content.css";
import doc1 from "../../../assets/doc1.jpg";
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

function Content2(){
    return (
        <>
            <div className="content2">
                <div className="content">
                    <div className="circle1"></div>
                    <div className="content-first">
                        <ul>
                            <li>Available Now</li>
                        </ul>
                    </div>
                <div className="content-second">
                    <img src={doc1} alt="doctor img" />
                    <p>
                        24/7 Support
                        <br />
                        For clincs
                        <br />
                        ⭐ Service #1
                    </p>
                </div>
                <div className="content-third">
                    <p>
                       98%
                       <br />
                       <span>Patient Satisfaction</span>
                    </p>
                </div>
                <div className="content-fourth">
                    <div className="calendar">
                        <CalendarTodayIcon />
                    </div>
                    <p>
                        Flexibility & Convenience
                        <br />
                        Schedule appointments anytime
                    </p>
                </div>
                <div className="circle2"></div>
                </div>
            </div>
        </>
    );    
}

export default Content2;