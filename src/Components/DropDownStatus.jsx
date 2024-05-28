import React from "react";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";

const DropDownStatus = ({ getOrderID, orderId }) => {
  console.log("getOrderID, orderId", getOrderID, orderId);
  return (
    <div className="status">
      <DropdownButton
        id="dropdown-basic-button"
        title="Select"
        variant="secondary"
      >
        <Dropdown.Item onClick={() => getOrderID(orderId, 0)}>Pending</Dropdown.Item>
        <Dropdown.Item onClick={() => getOrderID(orderId, 2)}>Preparing</Dropdown.Item>
        <Dropdown.Item onClick={() => getOrderID(orderId, 4)}> Completed</Dropdown.Item>
      </DropdownButton>
    </div>
  );
};

export default DropDownStatus;
