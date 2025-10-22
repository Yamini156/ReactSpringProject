import { UseState } from "react";

function student(){

     
    const[count, setCount] = UseState(0);
    const[age, setAge] = UseState(20);

    const ageChange =()=>{
        setAge(age+7);
    };

     const increment = ()=>{
        setCount(count + 1);

    };
    const decrement =()=>{
        setCount(count -1);
    };
    return(
        <div>
            {age}
            <button type="button" onClick={ageChange}>ageChange</button>
            <h4>JAVA FULL STACK</h4>
            {count}
            <button type="button" onClick={increment}>+</button>
            <button type="button" onClick={decrement}>-</button>

        </div>
        
    );
}

export default student;