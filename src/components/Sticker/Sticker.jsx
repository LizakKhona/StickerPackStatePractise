import { Component } from "react";

export default class Sticker extends Component {


    render() {
        const { sticker, isSellected, onToggle, onSelected } = this.props;
        // console.log(this.props.isSellected);
        return (
          <div
            onClick={() => {
              onToggle(sticker.img);
              onSelected(sticker.label)
            }}
            style={{
              border: "1px solid black",
              borderRadius: 8,
              padding: 8,
            }}
          >
            <img
              src={sticker.img}
              alt={sticker.label}
              width={120}
            />
            {isSellected && <p>{sticker.label}</p>}
          </div>
        );
    }
}