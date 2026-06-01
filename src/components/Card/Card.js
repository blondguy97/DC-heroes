import { Component } from "react";
import "./Card.css";

class Card extends Component {
  render() {
    return (
      <div onClick={this.props.onCardClick}
        className='card'
      >
        <img className="card__photo" src={this.props.photo} alt="Hero" />
        <div className="card__about">
          <div className="card__name">{this.props.name}</div>
          <div className="card__real-name">{this.props.realName}</div>
          <div className="card__powers"><b>Суперсилы:</b> {this.props.powers.join(', ')}</div>
        </div>
      </div>
    );
  }
}

export default Card;
