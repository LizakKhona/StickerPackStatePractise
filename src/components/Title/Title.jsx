import { Component } from "react";

export class Title extends Component {
    render() {
        return (
            <h1 style={{marginBottom: 30, marginTop: 20}}>{this.props.title}</h1>
        )
    }
}