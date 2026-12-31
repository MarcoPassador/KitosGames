import { Component } from "react";

class Proteger extends Component {
  state = { fallo: false };

  static getDerivedStateFromError() {
    return { fallo: true };
  }

  render() {
    const { aviso, children } = this.props;
    return this.state.fallo ? <p role="status">{aviso}</p> : children;
  }
}

export default Proteger;
