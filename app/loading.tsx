import Spinner from "@/components/common/spinner/Spinner";
import React from "react";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg-secondary/80 backdrop-blur-sm">
      <Spinner />
    </div>
  );
};

export default Loading;
