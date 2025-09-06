import "./section2.css";
import { Component } from "react";



class Props extends Component {
    constructor(props){
        super(props)
        this.state = {
            years: 27
        }
    }

    nextYear = () => {
        console.log("+++");
        this.setState({
            years: this.state.years + 1
        })
    }


    render (){
        const {name, surname, link} = this.props;
        return (
            <div>
                <h1>Hello my name is {name}</h1>
                <h1>My surname is {surname}</h1>
                <a href={link}>Here is the link of my bio</a>
                <h1>My age is {this.state.years}</h1>
                <button onClick={this.nextYear}>+++</button>
            </div>
        )
    }
}



export default Props;