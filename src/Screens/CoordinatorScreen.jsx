import { useMutation, useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import { useLocation, useNavigate } from "react-router-dom";
import apis from "../services";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slice/userSlice";
import reduxApis from "../redux/api";
import DropDownStatus from "../Components/DropDownStatus";
import { messaging } from "../firebase";
import { getMessaging, getToken } from "firebase/messaging";
import { FaMaximize, FaMinimize } from "react-icons/fa6";
import { MdExpandMore } from "react-icons/md";
import moment from "moment";

const CoordinatorScreen = () => {
  const [activeFilterBtn, setActiveFilterBtn] = useState("pending");
  const [search, setSearch] = useState("all");
  const [expandedOrders, setExpandedOrders] = useState({});
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loaderLogout, setLoaderLogout] = useState(false);

  let { user } = useSelector((store) => store.user);
  console.log("user coordinator", user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { coordinator, loading } = useSelector((store) => store.coordinator);
  console.log("COORDINATOR DATA THROUGH REDUX API DATA", coordinator);
  // console.log("COORDINATOR DATA THROUGH REDUX API DATA", coordinator.completed.orders);
  const { newOrders, newOrdersStatus } = useSelector((store) => store.customer);
  console.log("newOrdernewOrder", newOrders);
  console.log("newOrdersStatusnewOrdersStatus", newOrdersStatus);

  const fetchCoordinatorData = () => {
    dispatch(reduxApis.getCoordinatorData(search));
  };
  useEffect(() => {
    const timerId = setTimeout(() => {
      fetchCoordinatorData();
    }, 1000);

    // Fetch on initial render
    // fetchCoordinatorData();

    return () => {
      clearTimeout(timerId);
    };
  }, [search]);
  // console.log("searchsearch", search);

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  const logoutHandler = async () => {
    try {
      setLoaderLogout(true);
      await apis.authLogout({ user_id: user?.id });
      dispatch(logout());
      navigate("/login");
    } catch (error) {
      console.error("Error logging out:", error);
    } finally {
      setLoaderLogout(false);
    }
  };

  const { mutate, isPending, isLoading } = useMutation({
    mutationFn: apis.orderStatusStore,
    onError: function ({ message }) {
      toast.error(message);
    },
    onSuccess: ({ data: statusStore, status }) => {
      console.log("statusStorestatusStore:", statusStore);
      if (status === 200) {
        fetchCoordinatorData();
      }
    },
  });

  const getOrderID = (orderID, status) => {
    console.log("ORDERID, STATUS", orderID, status);
    mutate({
      order_id: orderID,
      status: status,
    });
  };

  const { mutate: mutateUpdateProfile } = useMutation({
    mutationFn: apis.updateProfile,
    onError: function ({ message }) {},
    onSuccess: ({ data, status }) => {
      console.log("UPDATE PROFILE:", data);
      dispatch(setUser(data?.data));
    },
  });

  const fetchToken = async () => {
    return getToken(messaging, {
      vapidKey:
        "BEi5L-bkWNbgKBKL3KBiymjzMl1q_rIzhKpl2IhRI8nwE5SMFH2kmx1fXgPSbopXuEZi-7Z804u3s33FVO9EyTY",
    })
      .then(async (currentToken) => {
        console.log("currentTokencurrentToken", currentToken);
        if (currentToken) {
          if (user) {
            mutateUpdateProfile({ firebase_web_token: currentToken });
          }
        }
      })
      .catch((err) => {
        console.log("An error occurred while retrieving token. ", err);
      });
  };

  useEffect(() => {
    (async () => {
      if (user) {
        await fetchToken();
      }
    })();
  }, []);

  const toggleExpanded = (orderId) => {
    console.log("orderIDD", orderId);
    setExpandedOrders((prevState) => ({
      ...prevState,
      [orderId]: !prevState[orderId],
    }));
  };

  const fullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };


  return (
    <>
      <div className="header">
        <img src="/assets/images/infyom.png" alt="logo" />
        <div className="coordinator-Name">
          <p>Coordinator :</p>
          <p className="station-name-heading">{user?.store?.name}</p>
        </div>
        <div style={{ display: "flex", gap: "50px", alignItems: "center" }}>
          {isFullscreen === true ? (
            <FaMinimize
              onClick={() => fullScreen()}
              style={{ cursor: "pointer" }}
              size={30}
            />
          ) : (
            <FaMaximize
              onClick={() => fullScreen()}
              style={{ cursor: "pointer" }}
              size={30}
            />
          )}

          <button onClick={logoutHandler}>
            {loaderLogout ? "loading..." : "Logout"}
          </button>
        </div>
      </div>

      <div className="container mt-2" id="coordinator">
        <div className="Station-person-name">
          <h1>NAME:</h1>
          <p>
            {user?.user?.first_name} {user?.user?.last_name}
          </p>
        </div>
        <div className="container-search-filter">
          <div className="search-con">
            <input
              type="search"
              placeholder="Search By Order ID"
              onChange={handleSearch}
              // defaultValue={search}
            />
          </div>
          <div className="filter-status-container">
            <button
              className={`pending ${
                activeFilterBtn === "pending" ? "active-filter" : ""
              }`}
              onClick={() => setActiveFilterBtn("pending")}
            >
              Pending ({coordinator?.pending?.count})
            </button>
            <button
              className={`preparing ${
                activeFilterBtn === "preparing" ? "active-filter-preparing" : ""
              }`}
              onClick={() => setActiveFilterBtn("preparing")}
            >
              Preparing ({coordinator?.preparing?.count})
            </button>
            <button
              className={`complete ${
                activeFilterBtn === "completed" ? "active-filter-completed" : ""
              }`}
              onClick={() => setActiveFilterBtn("completed")}
            >
              Completed ({coordinator?.completed?.count})
            </button>
          </div>
        </div>

        {loading ? (
          <>
            <div className="loaderWrapper-cart">
              <div className="loader">LOADER</div>
            </div>
          </>
        ) : (
          <div className="row">
            {activeFilterBtn === "pending" && (
              <>
                {coordinator?.pending?.orders.length > 0 ? (
                  coordinator?.pending?.orders
                    .slice()
                    .sort((a, b) => a.id - b.id)
                    .reverse()
                    .map((pending, index) => {
                      const isExpanded = expandedOrders[pending?.id] || false;

                      return (
                        <React.Fragment>
                          {/* {console.log("pendingCor", pending)} */}
                          <div className="col-4 mb-4" key={index}>
                            <div className="main-container coordinator">
                              {/* <h4>Item Status</h4> */}
                              <div className="order-ID">
                                <p>Order ID:</p>
                                <p>#{pending?.id}</p>
                              </div>
                              <div className="wrapper-new-order">
                                {pending?.id &&
                                  newOrders?.some(
                                    (order) => order?.id === pending?.id
                                  ) && (
                                    <p className="new blink-animation">NEW</p>
                                  )}
                              </div>

                              <div className="customer-container">
                                <div className="bottom">
                                  <div className="date-con">
                                    <h1>Date:</h1>
                                    <p>{moment(pending?.created_at).format(
        "MMMM Do YYYY, h:mm:ss a"
      )}</p>
                                  </div>
                                  <div className="order-type">
                                    <p>Order Type</p>
                                    <p>{pending?.order_type == "curve_side" ? "Curbside":pending?.order_type}</p>
                                 
                                  </div>
                                  <div className="order-type">
                                    <p>Payment Type</p>
                                    <p>{pending?.type}</p>
                                  </div>
                                  <div className="user-name">
                                    <p>Name:</p>
                                    <p>
                                      {pending?.ecommerceuser?.first_name}{" "}
                                      {pending?.ecommerceuser?.last_name}{" "}
                                    </p>
                                  </div>
                                  <div className="product-container-main">
                                    <div className="products">
                                      <h5>PRODUCTS:</h5>
                                      {pending?.sale_items
                                        ?.slice(
                                          0,
                                          isExpanded
                                            ? pending.sale_items.length
                                            : 2
                                        )
                                        .map((order, index) => {
                                          return (
                                            <>
                                              {/* {console.log("order", order)} */}
                                              <div className="one">
                                                <p className="productName">
                                                  {order?.product?.name_en}{" "}
                                                  <span>
                                                    x{order?.quantity}
                                                  </span>
                                                </p>
                                                <p
                                                  className="status"
                                                  style={{ color: "#e0201c" }}
                                                >
                                                  {order?.status == 0
                                                    ? "Pending"
                                                    : order?.status == 2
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
                                                          <p>{addons?.value}</p>
                                                        </div>
                                                      </div>
                                                    </>
                                                  );
                                                }
                                              )}
                                            </>
                                          );
                                        })}
                                    </div>
                                    {pending?.sale_items?.length > 2 && (
                                      <div className="viewmore-wrapper">
                                        <button
                                          onClick={() =>
                                            toggleExpanded(pending?.id)
                                          }
                                        >
                                          {isExpanded
                                            ? "View Less"
                                            : "View More"}
                                          <MdExpandMore size={20} />
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* <DropDownStatus
                                getOrderID={getOrderID}
                                orderId={pending?.id}
                                defaultValue={
                                  pending?.status == 0
                                    ? "Pending"
                                    : pending?.status == 2
                                    ? "Preparing"
                                    : "Completed"
                                }
                                id={
                                  pending?.status == 0
                                    ? 0
                                    : pending?.status == 2
                                    ? 2
                                    : 4
                                }
                              /> */}
                              {/* <div className="status">
                                <DropdownButton
                                  id="dropdown-basic-button"
                                  title="Select"
                                  variant="secondary"
                                >
                                  <Dropdown.Item>Pending</Dropdown.Item>
                                  <Dropdown.Item>Preparing</Dropdown.Item>
                                  <Dropdown.Item>Completed</Dropdown.Item>
                                </DropdownButton>
                              </div> */}
                            </div>
                          </div>
                        </React.Fragment>
                      );
                    })
                ) : (
                  <p className="no-order-found">
                    No orders are currently on pending.
                  </p>
                )}
              </>
            )}
            {activeFilterBtn === "preparing" && (
              <>
                {coordinator?.preparing?.orders.length > 0 ? (
                  coordinator?.preparing?.orders
                    .slice()
                    .reverse()
                    .map((pending, index) => {
                      const isExpanded = expandedOrders[pending?.id] || false;
                      return (
                        <React.Fragment key={index}>
                          {/* {console.log("pendingCor", pending)} */}
                          <div className="col-4 mb-4">
                            <div className="main-container coordinator">
                              {/* <h4>Item Status</h4> */}
                              <div
                                className="order-ID"
                                style={{ background: "#f39c12" }}
                              >
                                <p>Order ID:</p>
                                <p>#{pending?.id}</p>
                              </div>
                              <div className="wrapper-new-order">
                                {pending?.id &&
                                  newOrdersStatus?.some(
                                    (order) => order?.id === pending?.id
                                  ) && (
                                    <p className="new blink-animation preparing">
                                      New Order Preparing
                                    </p>
                                  )}
                              </div>
                              <div className="bottom">
                                <div className="date-con">
                                  <h1>Date:</h1>
                                  <p>{moment(pending?.created_at).format(
        "MMMM Do YYYY, h:mm:ss a"
      )}</p>
                                </div>
                                <div className="customer-container">
                                  <div className="order-type">
                                    <p>Order Type</p>
                                    <p>{pending?.order_type == "curve_side" ? "Curbside":pending?.order_type}</p>
                                 
                                  </div>
                                  <div className="order-type">
                                    <p>Payment Type</p>
                                    <p>{pending?.type}</p>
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
                                    {pending?.sale_items
                                      ?.slice(
                                        0,
                                        isExpanded
                                          ? pending.sale_items.length
                                          : 2
                                      )
                                      .map((order, index) => {
                                        return (
                                          <>
                                            <div className="one">
                                              <p className="productName">
                                                {order?.product?.name_en}{" "}
                                                <span>x{order?.quantity}</span>
                                              </p>
                                              <p
                                                className="status"
                                                style={{ color: order?.status == 0 ? "red" : order?.status == 2 ? "#f39c12" : "green"}}
                                              >
                                                {/* Preparing */}
                                                {order?.status == 0 
                                                  ? "Pending"
                                                  : order?.status == 2 
                                                  ? "Preparing"
                                                  : "Completed"}
                                              </p>
                                            </div>
                                            {
                                              order?.product_variation
                                              &&<>
                                                 <p className="addons">
                                                  <span>
                                                   Variation
                                                  </span>
                                                </p>
                                                <div className="addons">
                                               <p className="one-addons">
                                               <span>
                                                 <p>{order?.product_variation}</p>
                                               </span>
                                             </p>
                                                </div>
                                             </>
                                              }
                                              {
                                              order?.sale_item_addons?.length > 0
                                              &&
                                                 <p className="addons">
                                                  <span className="one-addons"> 
                                                    Addons
                                                    
                                                  </span>
                                                </p>
                                              
                                              }
                                            {order?.sale_item_addons?.map(
                                              (addons, index) => {
                                                return (
                                                  <>
                                                    <div className="addons">
                                                      <div className="one-addons">
                                                        <p>{addons?.value}</p>
                                                      </div>
                                                    </div>
                                                  </>
                                                );
                                              }
                                            )}
                                          </>
                                        );
                                      })}
                                  </div>
                                  {pending?.sale_items?.length > 2 && (
                                    <div className="viewmore-wrapper">
                                      <button
                                        onClick={() =>
                                          toggleExpanded(pending?.id)
                                        }
                                      >
                                        {isExpanded ? "View Less" : "View More"}
                                        <MdExpandMore size={20} />
                                      </button>
                                    </div>
                                  )}
                                </div>
                                {pending?.order_status == 12 && (
                                  <div className="d-flex justify-content-center align-items-center mt-3">
                                    <button
                                      className="new-btn"
                                      disabled={isLoading || isPending}
                                      style={{ backgroundColor: "green" }}
                                      onClick={() => getOrderID(pending?.id, 4)}
                                    >
                                      {isLoading || isPending
                                        ? "Loading..."
                                        : "Move Into Completed"}
                                    </button>
                                  </div>
                                )}

                                {/* <DropDownStatus
                                  getOrderID={getOrderID}
                                  orderId={pending?.id}
                                  defaultValue={
                                    pending?.status == 2
                                      ? "Preparing"
                                      : "Completed"
                                  }
                                  id={
                                    pending?.status == 0
                                      ? 0
                                      : pending?.status == 2
                                      ? 2
                                      : 4
                                  }
                                  hidePendingOption={true}
                                /> */}
                              </div>
                            </div>
                          </div>
                        </React.Fragment>
                      );
                    })
                ) : (
                  <p className="no-order-found">
                    No orders are currently on Preparing.
                  </p>
                )}
              </>
            )}
            {activeFilterBtn === "completed" && (
              <>
                {coordinator?.completed?.orders.length > 0 ? (
                  coordinator?.completed?.orders
                    .slice()
                    .reverse()
                    .map((pending, index) => {
                      const isExpanded = expandedOrders[pending?.id] || false;
                      return (
                        <React.Fragment key={index}>
                          <div className="col-4 mb-4">
                            <div className="main-container coordinator">
                              {/* <h4>Item Status</h4> */}

                              <div
                                className="order-ID"
                                style={{ background: "#2ecc71 " }}
                              >
                                <p>Order ID:</p>
                                <p>#{pending?.id}</p>
                              </div>
                              <div className="bottom">
                                <div className="date-con">
                                  <h1>Date:</h1>
                                  <p>{moment(pending?.created_at).format(
        "MMMM Do YYYY, h:mm:ss a"
      )}</p>
                                </div>
                                <div className="customer-container">
                                  <div className="order-type">
                                    <p>Order Type</p>
                                    <p>{pending?.order_type == "curve_side" ? "Curbside":pending?.order_type}</p>
                                  </div>
                                  <div className="order-type">
                                    <p>Payment Type</p>
                                    <p>{pending?.type}</p>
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
                                    {pending?.sale_items
                                      ?.slice(
                                        0,
                                        isExpanded
                                          ? pending.sale_items.length
                                          : 2
                                      )
                                      .map((order, index) => {
                                        return (
                                          <>
                                            <div className="one">
                                              <p className="productName">
                                                {order?.product?.name_en}{" "}
                                                <span>x{order?.quantity}</span>
                                              </p>
                                              <p
                                                className="status"
                                                style={{ color: "#2ecc71" }}
                                              >
                                                {/* {order?.status == 0
                                                  ? "Pending"
                                                  : order?.status == 2
                                                  ? "Preparing"
                                                  : "Completed"} */}
                                                Completed
                                              </p>
                                            </div>
                                            {
                                              order?.product_variation
                                              &&<>
                                                 <p className="addons">
                                                  <span>
                                                   Variation
                                                  </span>
                                                </p>
                                                <div className="addons">
                                               <p className="one-addons">
                                               <span>
                                                 <p>{order?.product_variation}</p>
                                               </span>
                                             </p>
                                                </div>
                                             </>
                                              }
                                              {
                                              order?.sale_item_addons?.length > 0
                                              &&
                                                 <p className="addons">
                                                  <span className="one-addons"> 
                                                    Addons
                                                    
                                                  </span>
                                                </p>
                                              
                                              }
                                            {order?.sale_item_addons?.map(
                                              (addons, index) => {
                                                return (
                                                  <>
                                                    <div className="addons">
                                                      <div className="one-addons">
                                                        <p>{addons?.value}</p>
                                                      </div>
                                                    </div>
                                                  </>
                                                );
                                              }
                                            )}
                                          </>
                                        );
                                      })}
                                  </div>

                                  {pending?.sale_items?.length > 2 && (
                                    <div className="viewmore-wrapper">
                                      <button
                                        onClick={() =>
                                          toggleExpanded(pending?.id)
                                        }
                                      >
                                        {isExpanded ? "View Less" : "View More"}
                                        <MdExpandMore size={20} />
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </React.Fragment>
                      );
                    })
                ) : (
                  <p className="no-order-found">
                    No orders have been completed yet.
                  </p>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default CoordinatorScreen;
