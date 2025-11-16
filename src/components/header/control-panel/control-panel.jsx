import style from "../header.module.css";
import SearcIcon from "../../../images/search.svg";
import BasketIcon from "../../../images/basket.svg";
import DefaultUserIcon from "../../../images/default-user-profile.svg";
import { openModal } from "../../../store/slices/modalSlice";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
export const ControlPanel = () => {
  const dispatch = useDispatch();
  return (
    <div className={style.controlPanel}>
      <button className={style.btnControlPanel}>
        <img src={SearcIcon} alt="" />
      </button>
      <button className={style.btnControlPanel}>
        <Link to={'/cart'}>
          <img src={BasketIcon} alt="" />
        </Link>
      </button>
      <button
        className={style.btnControlPanel}
        onClick={() => dispatch(openModal("register"))}
      >
        <img src={DefaultUserIcon} alt="" />
      </button>
    </div>
  );
};
