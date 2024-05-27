import React, { useEffect, useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import { useLocation, useNavigate } from "react-router-dom";

const CoordinatorScreen = () => {
  const [activeFilterBtn, setActiveFilterBtn] = useState("pending");
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (location.pathname === "/coordinator") {
      navigate("/coordinator");
    }
  }, [location.pathname]);
  return (
    <>
      <div className="header">
        <img src="/assets/images/infyom.png" alt="logo" />
        <button>Logout</button>
      </div>
      <div className="container mt-2" id="coordinator">
        <div className="container-search-filter">
          <div className="search-con">
            <input type="search" placeholder="Search" />
          </div>
          <div className="filter-status-container">
            <button
              className={`pending ${
                activeFilterBtn === "pending" ? "active-filter" : ""
              }`}
              onClick={() => setActiveFilterBtn("pending")}
            >
              Pending (10)
            </button>
            <button
              className={`preparing ${
                activeFilterBtn === "preparing" ? "active-filter" : ""
              }`}
              onClick={() => setActiveFilterBtn("preparing")}
            >
              Preparing (5)
            </button>
            <button
              className={`complete ${
                activeFilterBtn === "completed" ? "active-filter" : ""
              }`}
              onClick={() => setActiveFilterBtn("completed")}
            >
              Completed (8)
            </button>
          </div>
        </div>
        <div className="row">
          <div className="col-4 mb-4">
            <div className="main-container">
              {/* <h4>Item Status</h4> */}
              <div className="customer-container">
                <div className="order-ID">
                  <p>Order ID:</p>
                  <p># 1001</p>
                </div>
                <div className="order-type">
                  <p>Order Type</p>
                  <p>Dine In</p>
                </div>
                <div className="order-type">
                  <p>Payment Type</p>
                  <p>Card</p>
                </div>
                <div className="user-name">
                  <p>Name:</p>
                  <p>ABC USER</p>
                </div>
              </div>
              <div className="product-container-main">
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Completed</p>
                  </div>
                  <div className="addons">
                    <div className="one-addons">
                      <p>Small</p>
                    </div>
                    <div className="one-addons">
                      <p>Medium</p>
                    </div>
                    <div className="one-addons">
                      <p>Large</p>
                    </div>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Completed</p>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Completed</p>
                  </div>
                </div>
              </div>

              <div className="status">
                <DropdownButton
                  id="dropdown-basic-button"
                  title="Select"
                  variant="secondary"
                >
                  <Dropdown.Item href="#/action-1">Pending</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Preparing</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Completed</Dropdown.Item>
                </DropdownButton>
              </div>
            </div>
          </div>
          <div className="col-4 mb-4">
            <div className="main-container">
              {/* <h4>Item Status</h4> */}
              <div className="customer-container">
                <div className="order-ID">
                  <p>Order ID:</p>
                  <p># 1001</p>
                </div>
                <div className="order-type">
                  <p>Order Type</p>
                  <p>Dine In</p>
                </div>
                <div className="order-type">
                  <p>Payment Type</p>
                  <p>Card</p>
                </div>
                <div className="user-name">
                  <p>Name:</p>
                  <p>ABC USER</p>
                </div>
              </div>
              <div className="product-container-main">
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Preparing</p>
                  </div>
                  <div className="addons">
                    <div className="one-addons">
                      <p>Small</p>
                    </div>
                    <div className="one-addons">
                      <p>Medium</p>
                    </div>
                    <div className="one-addons">
                      <p>Large</p>
                    </div>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Pending</p>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Completed</p>
                  </div>
                </div>
              </div>

              <div className="status">
                <DropdownButton
                  id="dropdown-basic-button"
                  title="Select"
                  variant="secondary"
                >
                  <Dropdown.Item href="#/action-1">Pending</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Preparing</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Completed</Dropdown.Item>
                </DropdownButton>
              </div>
            </div>
          </div>
          <div className="col-4 mb-4">
            <div className="main-container">
              {/* <h4>Item Status</h4> */}
              <div className="customer-container">
                <div className="order-ID">
                  <p>Order ID:</p>
                  <p># 1001</p>
                </div>
                <div className="order-type">
                  <p>Order Type</p>
                  <p>Dine In</p>
                </div>
                <div className="order-type">
                  <p>Payment Type</p>
                  <p>Card</p>
                </div>
                <div className="user-name">
                  <p>Name:</p>
                  <p>ABC USER</p>
                </div>
              </div>
              <div className="product-container-main">
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Preparing</p>
                  </div>
                  <div className="addons">
                    <div className="one-addons">
                      <p>Small</p>
                    </div>
                    <div className="one-addons">
                      <p>Medium</p>
                    </div>
                    <div className="one-addons">
                      <p>Large</p>
                    </div>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Pending</p>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Completed</p>
                  </div>
                </div>
              </div>

              <div className="status">
                <DropdownButton
                  id="dropdown-basic-button"
                  title="Select"
                  variant="secondary"
                >
                  <Dropdown.Item href="#/action-1">Pending</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Preparing</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Completed</Dropdown.Item>
                </DropdownButton>
              </div>
            </div>
          </div>
          <div className="col-4 mb-4">
            <div className="main-container">
              {/* <h4>Item Status</h4> */}
              <div className="customer-container">
                <div className="order-ID">
                  <p>Order ID:</p>
                  <p># 1001</p>
                </div>
                <div className="order-type">
                  <p>Order Type</p>
                  <p>Dine In</p>
                </div>
                <div className="order-type">
                  <p>Payment Type</p>
                  <p>Card</p>
                </div>
                <div className="user-name">
                  <p>Name:</p>
                  <p>ABC USER</p>
                </div>
              </div>
              <div className="product-container-main">
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Preparing</p>
                  </div>
                  <div className="addons">
                    <div className="one-addons">
                      <p>Small</p>
                    </div>
                    <div className="one-addons">
                      <p>Medium</p>
                    </div>
                    <div className="one-addons">
                      <p>Large</p>
                    </div>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Pending</p>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Completed</p>
                  </div>
                </div>
              </div>

              <div className="status">
                <DropdownButton
                  id="dropdown-basic-button"
                  title="Select"
                  variant="secondary"
                >
                  <Dropdown.Item href="#/action-1">Pending</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Preparing</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Completed</Dropdown.Item>
                </DropdownButton>
              </div>
            </div>
          </div>
          <div className="col-4 mb-4">
            <div className="main-container">
              {/* <h4>Item Status</h4> */}
              <div className="customer-container">
                <div className="order-ID">
                  <p>Order ID:</p>
                  <p># 1001</p>
                </div>
                <div className="order-type">
                  <p>Order Type</p>
                  <p>Dine In</p>
                </div>
                <div className="order-type">
                  <p>Payment Type</p>
                  <p>Card</p>
                </div>
                <div className="user-name">
                  <p>Name:</p>
                  <p>ABC USER</p>
                </div>
              </div>
              <div className="product-container-main">
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Preparing</p>
                  </div>
                  <div className="addons">
                    <div className="one-addons">
                      <p>Small</p>
                    </div>
                    <div className="one-addons">
                      <p>Medium</p>
                    </div>
                    <div className="one-addons">
                      <p>Large</p>
                    </div>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Pending</p>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Completed</p>
                  </div>
                </div>
              </div>

              <div className="status">
                <DropdownButton
                  id="dropdown-basic-button"
                  title="Select"
                  variant="secondary"
                >
                  <Dropdown.Item href="#/action-1">Pending</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Preparing</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Completed</Dropdown.Item>
                </DropdownButton>
              </div>
            </div>
          </div>
          <div className="col-4 mb-4">
            <div className="main-container">
              {/* <h4>Item Status</h4> */}
              <div className="customer-container">
                <div className="order-ID">
                  <p>Order ID:</p>
                  <p># 1001</p>
                </div>
                <div className="order-type">
                  <p>Order Type</p>
                  <p>Dine In</p>
                </div>
                <div className="order-type">
                  <p>Payment Type</p>
                  <p>Card</p>
                </div>
                <div className="user-name">
                  <p>Name:</p>
                  <p>ABC USER</p>
                </div>
              </div>
              <div className="product-container-main">
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Preparing</p>
                  </div>
                  <div className="addons">
                    <div className="one-addons">
                      <p>Small</p>
                    </div>
                    <div className="one-addons">
                      <p>Medium</p>
                    </div>
                    <div className="one-addons">
                      <p>Large</p>
                    </div>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Pending</p>
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <p className="status">Completed</p>
                  </div>
                </div>
              </div>

              <div className="status">
                <DropdownButton
                  id="dropdown-basic-button"
                  title="Select"
                  variant="secondary"
                >
                  <Dropdown.Item href="#/action-1">Pending</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Preparing</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Completed</Dropdown.Item>
                </DropdownButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CoordinatorScreen;
