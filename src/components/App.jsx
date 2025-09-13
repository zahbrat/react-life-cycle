import { Component } from "react";
import Modal from "./Modal";

export default class App extends Component {
  state = {
    isOpened: false,
  };

  openModal = () => {
    this.setState({ isOpened: true });
  }

  render = () => (
    <>
      <button>Open Modal</button>
      <Modal text="Lorem ipsum dolor sit amet..." openModal={this.openModal} />
    </>
  );
}