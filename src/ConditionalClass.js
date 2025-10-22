import { Component } from "react";

class ConditionalClass extends Component{
    constructor(){
        super();
        this.state = {
            isLoggedIn: true
        };
    }
     
    render(){
        const {isLoggedIn} = this.state;
        if(isLoggedIn){
          return(
            <div>
                <h1>welcome yamini</h1>
            </div>
          );
        }
        else{
            return(
                <div>
                    <h1>welcome User!!!</h1>
                </div>
            );

        }
    };
}



export default ConditionalClass;