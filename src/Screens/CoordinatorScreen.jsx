import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import { useLocation, useNavigate } from "react-router-dom";
import apis from "../services";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slice/userSlice";

const CoordinatorScreen = () => {
  const [activeFilterBtn, setActiveFilterBtn] = useState("pending");
  const [search, setSearch] = useState("all");

  let { user } = useSelector((store) => store.user.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    isLoading,
    error,
    refetch,
    data: getCoordinatorData,
  } = useQuery({
    queryKey: ["getCoordinatorData"],
    queryFn: () => apis.getCoordinatorData(search),
    onError: (error) => {
      console.error("Error geting station data:", error);
    },
  });
  console.log("getCoordinatorData", getCoordinatorData);

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  useEffect(() => {
    const timerId = setTimeout(() => {
      refetch();
    }, 1000);
    return () => {
      clearTimeout(timerId);
    };
  }, [search, refetch]);
  console.log("searchsearch", search);

  const logoutHandler = async () => {
    await apis.authLogout({ user_id: user?.id });
    dispatch(logout());
    navigate("/login");
  };

  return (
    <>
      <div className="header">
        <img src="/assets/images/infyom.png" alt="logo" />
        <button onClick={logoutHandler}>Logout</button>
      </div>
      {isLoading ? (
        <>
          <div className="loaderWrapper-cart">
            <div className="loader">LOADER</div>
          </div>
        </>
      ) : (
        <>
          <div className="container mt-2" id="coordinator">
            <div className="container-search-filter">
              <div className="search-con">
                <input
                  type="search"
                  placeholder="Search"
                  onChange={handleSearch}
                />
              </div>
              <div className="filter-status-container">
                <button
                  className={`pending ${
                    activeFilterBtn === "pending" ? "active-filter" : ""
                  }`}
                  onClick={() => setActiveFilterBtn("pending")}
                >
                  Pending ({getCoordinatorData?.data?.data?.pending?.count})
                </button>
                <button
                  className={`preparing ${
                    activeFilterBtn === "preparing" ? "active-filter" : ""
                  }`}
                  onClick={() => setActiveFilterBtn("preparing")}
                >
                  Preparing ({getCoordinatorData?.data?.data?.preparing?.count})
                </button>
                <button
                  className={`complete ${
                    activeFilterBtn === "completed" ? "active-filter" : ""
                  }`}
                  onClick={() => setActiveFilterBtn("completed")}
                >
                  Completed ({getCoordinatorData?.data?.data?.completed?.count})
                </button>
              </div>
            </div>
            <div className="row">
              {activeFilterBtn === "pending" && (
                <>
                  {getCoordinatorData?.data?.data?.pending?.orders.length >
                  0 ? (
                    getCoordinatorData?.data?.data?.pending?.orders.map(
                      (pending, index) => {
                        return (
                          <React.Fragment key={index}>
                            {console.log("pendingCor", pending)}
                            <div className="col-4 mb-4">
                              <div className="main-container">
                                {/* <h4>Item Status</h4> */}
                                <div className="customer-container">
                                  <div className="order-ID">
                                    <p>Order ID:</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  <div className="order-type">
                                    <p>Order Type</p>
                                    <p>{pending?.order_type}</p>
                                  </div>
                                  <div className="order-type">
                                    <p>Payment Type</p>
                                    <p>{pending?.paymentType}</p>
                                  </div>
                                  <div className="user-name">
                                    <p>Name:</p>
                                    <p>
                                      {pending?.ecommerceuser?.first_name}{" "}
                                      {pending?.ecommerceuser?.last_name}{" "}
                                    </p>
                                  </div>
                                </div>
                                <div className="product-container-main">
                                  <div className="products">
                                    <h5>PRODUCTS:</h5>
                                    {pending?.sale_items?.map(
                                      (order, index) => {
                                        return (
                                          <>
                                            <div className="one">
                                              <p className="productName">
                                                {order?.product?.name}{" "}
                                                <span>x{order?.quantity}</span>
                                              </p>
                                              <p className="status">
                                                {pending?.status == 0
                                                  ? "Pending"
                                                  : pending?.status == 2
                                                  ? "Preparing"
                                                  : "Completed"}
                                              </p>
                                            </div>
                                            {order?.sale_item_addons?.map(
                                              (addons, index) => {
                                                return (
                                                  <>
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
                                                  </>
                                                );
                                              }
                                            )}
                                          </>
                                        );
                                      }
                                    )}

                              
                                  </div>
                                </div>

                                <div className="status">
                                  <DropdownButton
                                    id="dropdown-basic-button"
                                    title="Select"
                                    variant="secondary"
                                  >
                                    <Dropdown.Item >
                                      Pending
                                    </Dropdown.Item>
                                    <Dropdown.Item >
                                      Preparing
                                    </Dropdown.Item>
                                    <Dropdown.Item >
                                      Completed
                                    </Dropdown.Item>
                                  </DropdownButton>
                                </div>
                              </div>
                            </div>
                          </React.Fragment>
                        );
                      }
                    )
                  ) : (
                    <p className="no-order-found">
                      No orders are currently on pending.
                    </p>
                  )}
                </>
              )}
              {activeFilterBtn === "preparing" && (
                <>
                  {getCoordinatorData?.data?.data?.preparing?.orders.length >
                  0 ? (
                    getCoordinatorData?.data?.data?.preparing?.orders.map(
                      (pending, index) => {
                        return (
                          <React.Fragment key={index}>
                            {console.log("pendingCor", pending)}
                            <div className="col-4 mb-4">
                              <div className="main-container">
                                {/* <h4>Item Status</h4> */}
                                <div className="customer-container">
                                  <div className="order-ID">
                                    <p>Order ID:</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  <div className="order-type">
                                    <p>Order Type</p>
                                    <p>{pending?.order_type}</p>
                                  </div>
                                  <div className="order-type">
                                    <p>Payment Type</p>
                                    <p>{pending?.paymentType}</p>
                                  </div>
                                  <div className="user-name">
                                    <p>Name:</p>
                                    <p>
                                      {pending?.ecommerceuser?.first_name}{" "}
                                      {pending?.ecommerceuser?.last_name}{" "}
                                    </p>
                                  </div>
                                </div>
                                <div className="product-container-main">
                                  <div className="products">
                                    <h5>PRODUCTS:</h5>
                                    {pending?.sale_items?.map(
                                      (order, index) => {
                                        return (
                                          <>
                                            <div className="one">
                                              <p className="productName">
                                                {order?.product?.name}{" "}
                                                <span>x{order?.quantity}</span>
                                              </p>
                                              <p className="status">
                                                {pending?.status == 0
                                                  ? "Pending"
                                                  : pending?.status == 2
                                                  ? "Preparing"
                                                  : "Completed"}
                                              </p>
                                            </div>
                                            {order?.sale_item_addons?.map(
                                              (addons, index) => {
                                                return (
                                                  <>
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
                                                  </>
                                                );
                                              }
                                            )}
                                          </>
                                        );
                                      }
                                    )}
                                  </div>
                                </div>

                                <div className="status">
                                  <DropdownButton
                                    id="dropdown-basic-button"
                                    title="Select"
                                    variant="secondary"
                                  >
                                    <Dropdown.Item href="#/action-1">
                                      Pending
                                    </Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">
                                      Preparing
                                    </Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">
                                      Completed
                                    </Dropdown.Item>
                                  </DropdownButton>
                                </div>
                              </div>
                            </div>
                          </React.Fragment>
                        );
                      }
                    )
                  ) : (
                    <p className="no-order-found">
                      No orders are currently on Preparing.
                    </p>
                  )}
                </>
              )}
              {activeFilterBtn === "completed" && (
                <>
                  {getCoordinatorData?.data?.data?.completed?.orders.length >
                  0 ? (
                    getCoordinatorData?.data?.data?.completed?.orders.map(
                      (pending, index) => {
                        return (
                          <React.Fragment key={index}>
                            {console.log("pendingCor", pending)}
                            <div className="col-4 mb-4">
                              <div className="main-container">
                                {/* <h4>Item Status</h4> */}
                                <div className="customer-container">
                                  <div className="order-ID">
                                    <p>Order ID:</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  <div className="order-type">
                                    <p>Order Type</p>
                                    <p>{pending?.order_type}</p>
                                  </div>
                                  <div className="order-type">
                                    <p>Payment Type</p>
                                    <p>{pending?.paymentType}</p>
                                  </div>
                                  <div className="user-name">
                                    <p>Name:</p>
                                    <p>
                                      {pending?.ecommerceuser?.first_name}{" "}
                                      {pending?.ecommerceuser?.last_name}{" "}
                                    </p>
                                  </div>
                                </div>
                                <div className="product-container-main">
                                  <div className="products">
                                    <h5>PRODUCTS:</h5>
                                    {pending?.sale_items?.map(
                                      (order, index) => {
                                        return (
                                          <>
                                            <div className="one">
                                              <p className="productName">
                                                {order?.product?.name}{" "}
                                                <span>x{order?.quantity}</span>
                                              </p>
                                              <p className="status">
                                                {pending?.status == 0
                                                  ? "Pending"
                                                  : pending?.status == 2
                                                  ? "Preparing"
                                                  : "Completed"}
                                              </p>
                                            </div>
                                            {order?.sale_item_addons?.map(
                                              (addons, index) => {
                                                return (
                                                  <>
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
                                                  </>
                                                );
                                              }
                                            )}
                                          </>
                                        );
                                      }
                                    )}
                                  </div>
                                </div>

                                <div className="status">
                                  <DropdownButton
                                    id="dropdown-basic-button"
                                    title="Select"
                                    variant="secondary"
                                  >
                                    <Dropdown.Item href="#/action-1">
                                      Pending
                                    </Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">
                                      Preparing
                                    </Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">
                                      Completed
                                    </Dropdown.Item>
                                  </DropdownButton>
                                </div>
                              </div>
                            </div>
                          </React.Fragment>
                        );
                      }
                    )
                  ) : (
                    <p className="no-order-found">
                      No orders have been completed yet.
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default CoordinatorScreen;
