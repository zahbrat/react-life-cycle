import { Component } from "react";

export default class Modal extends Component {
  render = () => {
    const isOpenedResult = this.props.openModal();

    return (
      <div className={!isOpenedResult ? "" : "hidden"}>
        <p>{this.props.text}</p>
        <button>Escape</button>
      </div>
    );
  };
}