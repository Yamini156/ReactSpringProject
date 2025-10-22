function Testprops({name, age}){
    const names=["yamini","hema","mamatha","praisy"]
    return(
        <div>
            <ul>
                {names.map((name,index)=>(
                    <li>{index+1} - {name}</li>

                ))}
            </ul>
        Mr.{name} - {age}
        
        </div>
    );
    
}




export default Testprops;