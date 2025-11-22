import React from "react";
import { Link } from "react-router-dom";

const Group: React.FC = () => {
  return (

    <div>

      <Link to="/group" className="text-gray-500 underline relative top-[100px]">
        Գնալ Group Chat
      </Link>
    </div>
  );
};

export default Group;
