import {Component} from "react";

class Counter extends Component{

    constructor(){
        super();
        this.state={
            count:0,
            age:20
        };
    }
    changeAge =()=>{
        this.setState({age:30});
    };

    increment =() =>{
      this.setState({count:this.state.count+1});
    };
    decrement = ()=>{
        this.setState({count:this.state.count-1});
    };
    render(){
        return(
            <div>
              <p>{this.state.age}</p>
              <button type="button" onClick={this.changeAge}>age change</button>
              {this.state.count}
              <button type="button" onClick={this.increment}>+</button>
              <button type="button" onClick={this.decrement}>-</button>

            </div>
        );

    

    };

}


export default Counter;