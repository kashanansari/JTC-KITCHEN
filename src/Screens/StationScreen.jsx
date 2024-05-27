import React, { useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";

const StationScreen = () => {
  const [activeFilterBtn, setActiveFilterBtn] = useState("pending");

  return (
    <>
      <div className="header">
        <img src="/assets/images/infyom.png" alt="logo" />
        <button>Logout</button>
      </div>
      <div className="container mt-2 mb-5" id="station">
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
              <div className="product-container-main">
                <div className="orderID-con">
                  <p>Order ID</p>
                  <p>#1001</p>
                </div>
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
                    <div className="status">
                      <DropdownButton
                        id="dropdown-basic-button"
                        title="Select"
                        variant="secondary"
                      >
                        <Dropdown.Item href="#/action-1">Pending</Dropdown.Item>
                        <Dropdown.Item href="#/action-2">
                          Preparing
                        </Dropdown.Item>
                        <Dropdown.Item href="#/action-3">
                          Completed
                        </Dropdown.Item>
                      </DropdownButton>
                    </div>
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
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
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
              <div className="product-container-main">
                <div className="orderID-con">
                  <p>Order ID</p>
                  <p>#1001</p>
                </div>
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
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
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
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
              <div className="product-container-main">
                <div className="orderID-con">
                  <p>Order ID</p>
                  <p>#1001</p>
                </div>
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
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
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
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
              <div className="product-container-main">
                <div className="orderID-con">
                  <p>Order ID</p>
                  <p>#1001</p>
                </div>
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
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
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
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
              <div className="product-container-main">
                <div className="orderID-con">
                  <p>Order ID</p>
                  <p>#1001</p>
                </div>
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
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
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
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
              <div className="product-container-main">
                <div className="orderID-con">
                  <p>Order ID</p>
                  <p>#1001</p>
                </div>
                <div className="products">
                  <h5>PRODUCTS:</h5>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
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
                  </div>
                  <div className="one">
                    <p className="productName">
                      Latte <span>x1</span>
                    </p>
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

export default StationScreen;
