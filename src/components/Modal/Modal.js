import { Component } from "react";
import { createPortal } from "react-dom";

import "./Modal.css";

class Modal extends Component {
  constructor(props) {
    super(props);

    this.modalRoot = document.createElement("div");
    this.modalRoot.classList.add("modal-portal");
  }

  componentDidMount() {
    document.body.append(this.modalRoot);
    window.addEventListener("keydown", this.handleKeyDown);
  }

  componentWillUnmount() {
    document.body.remove(this.modalRoot);
    window.removeEventListener("keydown", this.handleKeyDown);
  }

  handleKeyDown = (e) => {
    if (e.key === "Escape") {
      this.props.onClose();
    }
  };

  render() {
    if (!this.props.hero || !this.props.isOpen) {
      return null;
    }

    const modalContent = (
      <div
        className="modal-overlay"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            this.props.onClose();
          }
        }}
      >
        <div className="modal-content">
          <button className="modal-close" onClick={this.props.onClose}>
            ×
          </button>
          <img
            className="modal-image"
            src={this.props.hero.photo}
            alt={this.props.hero.name}
          />
          <div className="modal-body">
            <h2 className="modal-title">Прозвище: {this.props.hero.name}</h2>
            <p className="modal-real-name">
              <strong>Настоящее имя:</strong> {this.props.hero.realName}
            </p>
            <p className="modal-description">{this.props.hero.bio}</p>
          </div>
        </div>
      </div>
    );

    return createPortal(modalContent, this.modalRoot);
  }
}

export default Modal;
