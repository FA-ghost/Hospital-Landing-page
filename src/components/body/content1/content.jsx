import React from "react";
import './content.css';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import AddIcon from '@mui/icons-material/Add';
import doc2 from "../../../assets/doc2.jpg";
import doc3 from "../../../assets/doc3.jpg";
import doc4 from "../../../assets/doc4.jpg";

function Content1(){
    return (
        <>
            <div className="content1">
                <div className="header">
                    <h1>Powering superior <span>telehealth from</span> end to end</h1>
                </div>
                <div className="sub">
                    <p>Telehealth solutions thoughfully designed to streamline your virtual care delivery.</p>
                </div>
                <div className="buttons">
                    <button className="get-start">Get Started <ArrowRightAltIcon /></button>
                    <button className="call">Book Scooping Call</button>
                </div>
                <div className="client-container">
                    <div className="clients">
                        <img src={doc2} alt="client 1" />
                        <img src={doc3} alt="client 2" />
                        <img src={doc4} alt="client 3" />
                        <button>
                            <AddIcon />
                        </button>
                    </div>
                    <div className="no-client">
                        <p><span>1000 +</span><br /> of happy user</p>
                    </div>
                </div>
                <div className="partner">
                    Interested in partnering with us? <span><ArrowRightAltIcon /></span>
                </div>
            </div>
        </>
    );
}

export default Content1;