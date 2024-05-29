import React, { useState, useEffect } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import { logout } from "../redux/slice/userSlice";
import apis from "../services";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import DropDownStatus from "../Components/DropDownStatus";
import UseDebounce from "../Components/useDebounce";

const StationScreen = () => {
  const [activeFilterBtn, setActiveFilterBtn] = useState("pending");
  const [search, setSearch] = useState("all");

  let { user } = useSelector((store) => store.user.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    isLoading,
    error,
    refetch,
    data: getStationData,
  } = useQuery({
    queryKey: ["getStationData"],
    queryFn: () => apis.getStationData(search),
    onError: (error) => {
      console.error("Error geting station data:", error);
    },
  });
  console.log("getStationData", getStationData);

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
  // console.log("searchsearch", search);

  const logoutHandler = async () => {
    await apis.authLogout({ user_id: user?.id });
    dispatch(logout());
    navigate("/login");
  };

  const getOrderID = (orderID, status) => {
    console.log("ORDERID, STATUS", orderID, status);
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
          <div className="container mt-2 mb-5" id="station">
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
                  Pending ( {getStationData?.data?.data?.pending?.count} )
                </button>
                <button
                  className={`preparing ${
                    activeFilterBtn === "preparing" ? "active-filter" : ""
                  }`}
                  onClick={() => setActiveFilterBtn("preparing")}
                >
                  Preparing ( {getStationData?.data?.data?.preparing?.count} )
                </button>
                <button
                  className={`complete ${
                    activeFilterBtn === "completed" ? "active-filter" : ""
                  }`}
                  onClick={() => setActiveFilterBtn("completed")}
                >
                  Completed ( {getStationData?.data?.data?.completed?.count} )
                </button>
              </div>
            </div>
            <div className="row">
              {activeFilterBtn === "pending" && (
                <>
                  {getStationData?.data?.data?.pending?.orders.length > 0 ? (
                    getStationData?.data?.data?.pending?.orders.map(
                      (pending, index) => {
                        return (
                          <React.Fragment>
                            {console.log("pendingpending", pending)}
                            <div className="col-4 mb-4">
                              <div className="main-container">
                                <div className="product-container-main">
                                  <div className="orderID-con">
                                    <p>Order ID</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  {pending?.sale_items?.map((order, index) => {
                                    return (
                                      <>
                                        {console.log("ordersorders", order)}
                                        <div className="products">
                                          <h5>PRODUCTS:</h5>
                                          <div className="one">
                                            <p className="productName">
                                              {order?.product?.name}{" "}
                                              <span>(x{order?.quantity})</span>
                                            </p>
                                            <DropDownStatus
                                              getOrderID={getOrderID}
                                              orderId={order?.id}
                                            />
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
                                        </div>
                                      </>
                                    );
                                  })}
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
                  {getStationData?.data?.data?.preparing?.orders.length > 0 ? (
                    getStationData?.data?.data?.preparing?.orders.map(
                      (pending, index) => {
                        return (
                          <React.Fragment key={index}>
                            {/* {console.log("pendingpending", pending)} */}
                            <div className="col-4 mb-4">
                              <div className="main-container">
                                <div className="product-container-main">
                                  <div className="orderID-con">
                                    <p>Order ID</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  {pending?.sale_items?.map((order, index) => {
                                    return (
                                      <>
                                        {/* {console.log("ordersorders", order)} */}
                                        <div className="products">
                                          <h5>PRODUCTS:</h5>
                                          <div className="one">
                                            <p className="productName">
                                              {order?.product?.name}{" "}
                                              <span>x{order?.quantity}</span>
                                            </p>
                                            <DropDownStatus
                                              getOrderID={getOrderID}
                                              orderId={order?.id}
                                            />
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
                                        </div>
                                      </>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </React.Fragment>
                        );
                      }
                    )
                  ) : (
                    <p className="no-order-found">
                      No orders are currently being prepared.
                    </p>
                  )}
                </>
              )}
              {activeFilterBtn === "completed" && (
                <>
                  {getStationData?.data?.data?.completed?.orders.length > 0 ? (
                    getStationData?.data?.data?.completed?.orders.map(
                      (pending, index) => {
                        return (
                          <React.Fragment key={index}>
                            {/* {console.log("pendingpending", pending)} */}
                            <div className="col-4 mb-4">
                              <div className="main-container">
                                <div className="product-container-main">
                                  <div className="orderID-con">
                                    <p>Order ID</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  {pending?.sale_items?.map((order, index) => {
                                    return (
                                      <>
                                        {/* {console.log("ordersorders", order)} */}
                                        <div className="products">
                                          <h5>PRODUCTS:</h5>
                                          <div className="one">
                                            <p className="productName">
                                              {order?.product?.name}{" "}
                                              <span>x{order?.quantity}</span>
                                            </p>
                                            <DropDownStatus
                                              getOrderID={getOrderID}
                                              orderId={order?.id}
                                            />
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
                                        </div>
                                      </>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </React.Fragment>
                        );
                      }
                    )
                  ) : (
                    <p className="no-order-found">
                      No orders have been completed yet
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

export default StationScreen;
