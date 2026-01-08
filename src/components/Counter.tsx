import { useState } from "react";

function Counter() {
    // set count state initially 0
    // set setCount as the state function
    const [count, setCount] = useState(0);
    // create an arrow function to increase, decrease and reset the counter
    const increment = () => setCount(count + 1);
    const decrease = () => setCount(count - 1);
    const reset = () => setCount(0);
    // button untuk increase/decrease/reset count
    return (
        <div>
            <p className="counterDisplay">{count}</p>
            <button onClick={increment}>Increase</button>
            <button onClick={decrease}>Decrease</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}

export default Counter;