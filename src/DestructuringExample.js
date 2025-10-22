import { Component} from "react";

class DestructuringExample extends Component {
    constructor(){
        super();
        this.state ={
            firstName:" yamini",
            lastName: "marella"
        }
    }
    render(){
        const{firstName,lastName} = this.props;
        return(
            <div>
             Mr.{lastName} . {firstName}
            </div>
        );
    }
}

export default DestructuringExample;