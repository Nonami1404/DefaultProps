import "./section1.css";
import React, {useState} from "react";

function Section1(){

    const [counter, setCounter] = useState(0);
    
    function UpdateNum(){
        setCounter((prevNum) => prevNum + 1);
    };

    return(
        <div>
            <h1>{counter}</h1>
            <button onClick={UpdateNum}></button>
        </div>        
    )
}

export default Section1;