import React from "react";
import "./body.css";
import Content1 from "./content1/content";
import Content2 from "./content2/content";

function Body(){
    return (
        <>
            <div className="contents">
                <Content1 />
                <Content2 />
            </div>
        </>
    );
}

export default Body;