import React from "react"
function Count() {
    let number=0;
    let ptag = document.getElementById("ptag")
    function increment(){
            number=number+1
            ptag.innerHTML = number;
    }
    function decrement(){
        number=number-1
        ptag.innerHTML = number;
    }
    function reset(){
        number=0
            ptag.innerHTML = number;
    }
    return(
    <>
    <div>

        <h1>Count Component</h1>
        <p id="ptag">0</p>
        <div className="Counter flex justify-center items-center h-20 w-20">
            <button onClick={increment}>increment</button>
            <button onClick={decrement}>decrement</button>
            <button onClick={reset}>reset</button>

        </div>
    </div>
    </>

    )
}
export default Count