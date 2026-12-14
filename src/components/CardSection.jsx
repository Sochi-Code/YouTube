import "./CSS/CardSection.css";

const CardSection = (props) => {
  return (
    <div className="horizontal_card">
      <div className="img">
        <img className="bgimg" src={props.image} alt="" />
      </div>
      <div className="text">
        <div className="main">
          <h5>{props.details}</h5>
        </div>
        <div className="foot">
          <span>{props.views}</span>
        </div>
      </div>
    </div>
  );
};

export default CardSection;
