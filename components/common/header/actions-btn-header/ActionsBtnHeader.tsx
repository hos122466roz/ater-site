import React from "react";
import SercheBtn from "./SercheBtn";
import AutBtn from "./AutBtn";
import BagBtn from "./BagBtn";

const ActionsBtnHeader = () => {
  return (
    <div className="flex items-center gap-x-2 text-secondary transition *:cursor-pointer *:hover:text-primary sm:gap-x-3">
      {/* <SercheBtn /> */}
      <AutBtn />
      <BagBtn />
    </div>
  );
};

export default ActionsBtnHeader;
