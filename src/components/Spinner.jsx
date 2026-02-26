import React from "react";

const Spinner = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="w-8 h-8 border-3 border-t-red-700 rounded-full animate-spin"></div>
    </div>
  );
};

export default Spinner;
