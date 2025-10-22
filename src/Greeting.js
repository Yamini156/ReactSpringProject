import { useState } from "react";
function Greeting(){
    const [IsMorning, setIsMorning] = useState(true);
    const [showNotification, setShowNotification] = useState(true);
    return(
        <div>
            {showNotification &&  <p> You have new messages!</p>}
          <h1>{IsMorning? 'Good Morning!!!!':'Good day'}</h1>
          <button type="button" onClick={()=> setIsMorning(!IsMorning)}>change greeting</button>
        </div>
    );
}




export default Greeting;