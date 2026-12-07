import { Component } from 'react'
import './App.css'
import StickerList from './components/StickerList/StickerList'
import { Title } from './components/Title/Title'
import { GlobalStyle } from './GlobalStyle'
import stickers from "./stickers.json"


class App extends Component {

  state = {
    label: ""
  }

  onSelected = (title) => {
    this.setState({label: title})
  }

  render() {
    return (
      <>
        <Title title={this.state.label} />
        <StickerList onSelected={this.onSelected} stickers={stickers} />
        <GlobalStyle />
      </>
    );
 }
}

export default App
