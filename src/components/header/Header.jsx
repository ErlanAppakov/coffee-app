import { Logo } from "../logo/logo";
import { Modal } from "../modal/modal";
import { ControlPanel } from "./control-panel/control-panel";
import style from "./header.module.css";
import { Menu } from "./menu/menu";
export const Header = () => {
  return (
    <header className={style.header}>
      <div className="container">
        <div className={style.headerInner}>
          <Logo />
          <Menu />
          <ControlPanel />
          <Modal />
        </div>
      </div>
    </header>
  );
};
