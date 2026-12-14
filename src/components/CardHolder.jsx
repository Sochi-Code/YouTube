import "./CSS/CardHolder.css";
import { HiDotsVertical } from "react-icons/hi";
import { IoCheckmarkCircle } from "react-icons/io5";
import { IoPlayOutline } from "react-icons/io5";

const CardHolder = (props) => {
  return (
    <div className="card_holder">
      <div className="post">
        <img className="video_player" src={props.video} />
      </div>
      <div className="details">
        <div className="icon">
          <img className="img" src={props.img} alt="" />
        </div>
        <div className="icon_details">
          <h5 className="h5">{props.h5}</h5>
          <HiDotsVertical className="vertical" />
        </div>
      </div>
      <div className="footer">
        <span className="span">
          {props.span} <IoCheckmarkCircle className="play" />
          <IoPlayOutline className="play" /> <span>{props.spann}</span>
        </span>
      </div>
    </div>
  );
};

export default CardHolder;
