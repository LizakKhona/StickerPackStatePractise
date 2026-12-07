import { Component } from "react"
import {Box} from "../Box/Box"
import Sticker from "../Sticker/Sticker"


export default class StickerList extends Component {

    state = {
        selectedSticker: null,
    }
    
    

    selectSticker = (img) => {
        // console.log(img);
        
        this.setState({selectedSticker: img})
    }

    render() {
        console.log(this.state.selectedSticker);
        return (
          <Box as="ul" display="flex">
            {this.props.stickers.map((sticker, index) => (
              <li key={index}>
                <Sticker
                  onSelected={this.props.onSelected}
                  isSellected={this.state.selectedSticker === sticker.img}
                  onToggle={this.selectSticker}
                  sticker={sticker}
                />
              </li>
            ))}
          </Box>
        );
    }
}