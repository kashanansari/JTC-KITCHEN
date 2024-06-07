import React, { useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import Form from "react-bootstrap/Form";

const DropDownStatus = ({ getOrderID, orderId, defaultValue, id,hidePendingOption }) => {
  console.log("hidePendingOption",hidePendingOption)
  // console.log("getOrderID, orderId", getOrderID, orderId);
  const [showDropDown, setShowDropDown] = useState(false);
  return (
    <div className="status">
      {/* <DropdownButton
        id="dropdown-basic-button"
        title={"select"}
        variant="secondary"
      >
        <Dropdown.Item defaultValue={defaultValue} ></Dropdown.Item>
        <Dropdown.Item onClick={() => getOrderID(orderId, 0)} >
          Pending
        </Dropdown.Item>
        <Dropdown.Item onClick={() => getOrderID(orderId, 2)} active>
          Preparing
        </Dropdown.Item>
        <Dropdown.Item onClick={() => getOrderID(orderId, 4)}>
          {" "}
          Completed
        </Dropdown.Item>
      </DropdownButton> */}

      <div
        className="custom-dropdown"
        onClick={() => {
          setShowDropDown(!showDropDown);
        }}
      >
        <div
          className="selectedValue"
          value={id === 0 ? 0 : id === 2 ? 2 : 4}
          // onClick={() => getOrderID(orderId, id)}
        >
          <p>
          {defaultValue}
          </p>
        </div>
        {showDropDown && (
          <div className="dropdownOption">
            <ul>
              {/* {id != 0 && ( */}
              {!hidePendingOption && <li onClick={() => getOrderID(orderId, 0)}>Pending</li>}

              {/* )} */}
              {/* {id != 2 && ( */}
                <li onClick={() => getOrderID(orderId, 2)}>Preparing</li>
              {/* )} */}
              {/* {id != 4 && ( */}
                <li onClick={() => getOrderID(orderId, 4)}>Completed</li>
              {/* )} */}
            </ul>
          </div>
        )}

        {/* {id != 0 && (
          <div value="1">
            <div > Pending </div>
          </div>
        )}
        {id != 2 && (
          <div
            value="2"
            onChange={(e) => {
              getOrderID(orderId, 2);
            }}
          >
            Preparing
          </div>
        )}
        {id != 4 && (
          <div value="3" onChange={() => getOrderID(orderId, 4)}>
            Completed
          </div>
        )} */}
      </div>
    </div>
  );
};

export default DropDownStatus;
