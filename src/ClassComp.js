import React, { Component } from "react";


class MyClass extends Component{
    constructor(){
        super()
        // this.name='Pooja';
        // this.city='Nagpur';

        this.state={name:'pooja',city:'nagpur'}
    }

     change=()=>{
        this.setState({name:'medhansh'})

    }

    render(){
        return(
            <>
                <h1>Good Morning..!!</h1>
                <p>Student Name is {this.state.name}</p>
                <p>City: {this.state.city}</p>
                <button onClick={this.change}>Change</button>
            </>
        )

    }
}

export default MyClass;