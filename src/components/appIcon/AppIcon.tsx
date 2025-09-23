import { IoFlash } from "react-icons/io5";

import "./AppIcon.css";

const AppIcon: React.FC = () => {
  return (
    <div className="general-container">
      <div className="icon-container">
        <IoFlash color="#fff" />
      </div>
      <span>LiveCart</span>
    </div>
  );
};

export default AppIcon;
