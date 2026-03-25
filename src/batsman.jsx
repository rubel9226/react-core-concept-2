import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0);

    const [sixes, setSixes] = useState(0);

    const handleSingle = () => {
        let updatedRuns = runs + 1;
        setRuns(updatedRuns)
    }


    const handleFour = () => {
        let updatedRuns = runs + 4;
        setRuns(updatedRuns)
    }


    const handleSix = () => {
        let updatedRuns = runs + 6;
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes);
        setRuns(updatedRuns);
    }
    return (
        <div>
            <h3>Player: Bangladeshi Batsman:.</h3>
            <p><small>Six: {sixes}</small></p>
            {
                runs > 50 && <p>You Score: 50</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}