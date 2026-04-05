import { useState } from "react"
export default function Score (){

    let [runs, setRuns] = useState(0)
    let [fours, setFour] = useState(0)
    let [sixes, setSix] = useState(0)

    let singles = () => {
        let updateSingles = runs + 1;
        setRuns(updateSingles);
    }
    let four = () => {
        let updateFour = runs + 4;
        let countFour = fours + 1;
        setRuns(updateFour);
        setFour(countFour);
    }
    let six = () => {
        let updateSix = runs + 6;
        let countSix = sixes + 1;
        setRuns(updateSix);
        setSix(countSix);
    }

return(
    <div className="container">
        <h1>Cricket Run Score</h1>
        <h3>Total Run: {runs} </h3>
        <p>Four: {fours} ; Sixes: {sixes} </p>
        <button onClick={singles}>Singles</button>
        <button onClick={four}>Four</button>
        <button onClick={six}>Six</button>
        {
            runs >= 50 && <p>Congratulation! You Got a Fifty</p>
        }
        
    </div>
)
    

}