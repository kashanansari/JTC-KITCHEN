import React, { useState, useEffect } from "react";
import { logout } from "../redux/slice/userSlice";
import apis from "../services";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import DropDownStatus from "../Components/DropDownStatus";
import reduxApis from "../redux/api";
import { messaging } from "../firebase";
import { getMessaging, getToken } from "firebase/messaging";
import { setStation } from "../redux/slice/stationSlice";
import { MdExpandMore } from "react-icons/md";
import { FaMaximize, FaMinimize } from "react-icons/fa6";
import moment from "moment";
import Countdown from 'react-countdown';  

const StationScreen = () => {
  const [activeFilterBtn, setActiveFilterBtn] = useState("pending");
  const [search, setSearch] = useState("all");
  const [expandedOrders, setExpandedOrders] = useState({});
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loaderLogout, setLoaderLogout] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { station, loading } = useSelector((store) => store.station);
  let { user } = useSelector((store) => store.user);
  const { newOrders } = useSelector((store) => store.customer);
  console.log("newOrdernewOrder", newOrders);
  console.log("userrrrrr", user);

  console.log("STATION THROUGH REDUX API DATA", station);

  const fetchStationData = () => {
    dispatch(reduxApis?.getStationData(search));
  };

  useEffect(() => {
    const timerId = setTimeout(() => {
      fetchStationData();
    }, 1000);
    return () => {
      clearTimeout(timerId);
    };
  }, [search]);
  // console.log("searchsearch", search);

  // const {
  //   isLoading,
  //   error,
  //   refetch,
  //   data: getStationData,
  // } = useQuery({
  //   queryKey: ["getStationData"],
  //   queryFn: () => apis.getStationData(search),
  //   onError: (error) => {
  //     console.error("Error geting station data:", error);
  //   },
  // });
  // console.log("getStationData", getStationData);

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

  const { mutate, isLoading,isPending } = useMutation({
    mutationFn: apis.orderStatusStation,
    onError: function ({ message }) {
      toast.error(message);
    },
    onSuccess: ({ data: statusStation, status }) => {
      console.log("statusStationstatusStation:", statusStation);
      if (status === 200) {
        fetchStationData();
        // dispatch(setStation(statusStation?.data));
      }
    },
  });

  const getOrderID = (orderID, status , categoryId) => {
    console.log("ORDERID, STATUS", categoryId);
    mutate({
      order_id: orderID,
      status: status,
      product_category_id:categoryId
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


    // Renderer callback with condition
const renderer = ({hours, minutes, seconds, completed }) => {
  if (completed) {
    // Render a completed state
    return "Time Exceeded";
  } else {
    // Render a countdown
    const formattedTime = `${String(hours).padStart(2, "0")} : ${String(minutes).padStart(2, "0")} : ${String(seconds).padStart(2, "0")}`;

    return <span>{formattedTime}</span>;
  }
};

  return (
    <>
      <div className="header">
        <img src="/assets/images/infyom.png" alt="logo" />
        <div className="coordinator-Name">
          <p>Station:</p>
          <p className="station-name-heading">{user?.station?.name}</p>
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

      <>
        <div className="container mt-2 mb-5" id="station">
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
                Pending ( {station?.pending?.count} )
              </button>
              <button
                className={`preparing ${
                  activeFilterBtn === "preparing"
                    ? "active-filter-preparing"
                    : ""
                }`}
                onClick={() => setActiveFilterBtn("preparing")}
              >
                Preparing ( {station?.preparing?.count} )
              </button>
              <button
                className={`complete ${
                  activeFilterBtn === "completed"
                    ? "active-filter-completed"
                    : ""
                }`}
                onClick={() => setActiveFilterBtn("completed")}
              >
                Completed ( {station?.completed?.count} )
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
            <>
              <div className="row">
                {activeFilterBtn === "pending" && (
                  <>
                    {station?.pending?.orders.length > 0 ? (
                      station?.pending?.orders
                        .slice()
                        .sort((a, b) => a.id - b.id)
                        .reverse()
                        .map((pending, index) => {
                          const isExpanded =
                            expandedOrders[pending?.id] || false;

                          return (
                            <React.Fragment>
                              {/* {console.log("pendingpending", pending)} */}
                              <div className="col-4 mb-4">
                                <div className="main-container station">
                                  <div
                                    className="orderID-con"
                                    style={{ background: "#e0201c" }}
                                  >
                                    <p>Order ID</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  <div className="product-container-main">
                                    <div className="wrapper-new-order">
                                      <h5 className="product-head">
                                        PRODUCTS:
                                      </h5>
                                      {pending?.id &&
                                        newOrders?.some(
                                          (order) => order?.id === pending?.id
                                        ) && (
                                          <p className="new blink-animation">
                                            NEW
                                          </p>
                                        )}
                                    </div>
                                    <div className="date-con">
                                      <h1>Date:</h1>
                                      <p>{moment(pending?.created_at)?.format("MMMM Do YYYY, h:mm:ss a")}</p>
                                    </div>

                                    {pending?.sale_items
                                      ?.slice(
                                        0,
                                        isExpanded
                                          ? pending?.sale_items?.length
                                          : 2
                                      )
                                      .map((order, index) => {
                                        return (
                                          <>
                                            <div className="products">
                                              <div className="one">
                                                <p className="productName">
                                                  {order?.product?.name_en}{" "}
                                                  <span>
                                                    (x{order?.quantity})
                                                  </span>
                                                  
                                                </p>
                                               
                                                {/* <DropDownStatus
                                                  getOrderID={getOrderID}
                                                  orderId={order?.id}
                                                  orderType={"pending"}
                                                  defaultValue={
                                                    order?.status == 0
                                                      ? "Pending"
                                                      : order?.status == 2
                                                      ? "Preparing"
                                                      : "Completed"
                                                  }
                                                  id={
                                                    order?.status == 0
                                                      ? 0
                                                      : order?.status == 2
                                                      ? 2
                                                      : 4
                                                  }
                                                /> */}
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
                                                      {/* {
                                                  console.log("addons",addons)
                                                } */}
                                                      <div className="addons">
                                                        <div className="one-addons">
                                                          <p>{addons?.value}</p>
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
                                  <div className="d-flex justify-content-center align-items-center">
                                  <button className="new-btn" onClick={()=>getOrderID(pending?.id,2,pending?.sale_items?.[0]?.product_category_id)} disabled={isLoading || isPending}>{isLoading || isPending ? "Loading...": "Move Into Preparing" }</button>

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
                  {console.log(station?.preparing?.orders,"station?.preparing?station?.preparing?station?.preparing?")}
                    {station?.preparing?.orders.length > 0 ? (
                      station?.preparing?.orders
                        .slice()
                        .reverse()
                        .map((pending, index) => {
                          const isExpanded = expandedOrders[pending?.id] || false;
                          const isBlinking = pending?.sale_items[0]?.max_time > Date.now() / 1000;
                       
                          const endTime = moment(pending.start_making_time, "h:mm:ss A");
                         const remainingTime = endTime.add(pending.time, 'minutes');
                          return (
                            <React.Fragment key={index}>
                              {console.log("pendingpending", pending?.sale_items[0]?.max_time)}
                              <div className="col-4 mb-4">
                                <div className="main-container">
                                  <div
                                    className="orderID-con"
                                    style={{ background: "#f39c12" }}
                                  >
                                    <p>Order ID</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  <div className="product-container-main">
                                    
                                    <div className="timer date-con" >
                                    <h1>Preparing Time:</h1> 
                                   <h4 className="new-btn"><Countdown date={remainingTime} renderer={renderer} /></h4>
                                  </div>
                                    <h5 className="product-head">PRODUCTS:</h5>
                                    <div className="date-con">
                                      <h1>Date:</h1>
                                      <p>{moment(pending?.created_at).format(
        "MMMM Do YYYY, h:mm:ss a"
      )}</p>
                                    </div>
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
                                            {/* {console.log("ordersorders", order)} */}
                                            <div className="products">
                                              {/* <h5>PRODUCTS:</h5> */}
                                              <div className="one">
                                                <p className="productName">
                                                  {order?.product?.name_en}{" "}
                                                  <span>
                                                    x{order?.quantity}
                                                  </span>
                                                </p>
                                                {/* <p className="status">
                                              {pending?.status == 0
                                                ? "(Pending)"
                                                : pending?.status == 2
                                                ? "(Preparing)"
                                                : "(Completed)"}
                                            </p> */}
                                              
                                               
                                                {/* <DropDownStatus
                                                  getOrderID={getOrderID}
                                                  orderId={order?.id}
                                                  orderType={"preparing"}
                                                  defaultValue={
                                                    order?.status == 0
                                                      ? "Pending"
                                                      : order?.status == 2
                                                      ? "Preparing"
                                                      : "Completed"
                                                  }
                                                  id={
                                                    order?.status == 0
                                                      ? 0
                                                      : order?.status == 2
                                                      ? 2
                                                      : 4
                                                  }
                                                /> */}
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
                                            </div>
                                        
                                          </>
                                        );
                                      })}
                                      
                                          <div className="d-flex justify-content-center align-items-center mt-2">
                                            <button className="new-btn" style={{ backgroundColor:"green" }} onClick={()=>getOrderID(pending?.id,12,pending?.sale_items?.[0]?.product_category_id)} disabled={isLoading || isPending }>{isLoading || isPending?"Loading...":"Move Into Completed"}</button>
                                            </div>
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
                            </React.Fragment>
                          );
                        })
                    ) : (
                      <p className="no-order-found">
                        No orders are currently being prepared.
                      </p>
                    )}
                  </>
                )}
                {activeFilterBtn === "completed" && (
                  <>
                    {station?.completed?.orders.length > 0 ? (
                      station?.completed?.orders
                        .slice()
                        .reverse()
                        .map((pending, index) => {
                          const isExpanded =
                            expandedOrders[pending?.id] || false;
                          return (
                            <React.Fragment key={index}>
                              {console.log("pendingpending", pending)}
                              <div className="col-4 mb-4">
                                <div className="main-container">
                                  <div
                                    className="orderID-con"
                                    style={{ background: "#2ecc71 " }}
                                  >
                                    <p>Order ID</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  <div className="product-container-main">
                                    <h5 className="product-head">PRODUCTS:</h5>
                                    <div className="date-con">
                                      <h1>Date:</h1>
                                      <p>{moment(pending?.created_at).format(
        "MMMM Do YYYY, h:mm:ss a"
      )}</p>
                                    </div>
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
                                            {/* {console.log("ordersorders", order)} */}
                                            <div className="products">
                                              {/* <h5>PRODUCTS:</h5> */}
                                              <div className="one">
                                                <p className="productName">
                                                  {order?.product?.name_en}{" "}
                                                  <span>
                                                    x{order?.quantity}
                                                  </span>
                                                </p>
                                                <p
                                                  className="status"
                                                  style={{ color: "#2ecc71" }}
                                                >
                                                Completed
                                                  {/* {order?.status == 0
                                                    ? "Pending"
                                                    : order?.status == 2
                                                    ? "Preparing"
                                                    : "Completed"} */}
                                                </p>
                                                {/* <DropDownStatus
                                            getOrderID={getOrderID}
                                            orderId={order?.id}
                                          /> */}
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
                                            </div>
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
            </>
          )}
        </div>
      </>
      {/* )} */}
    </>
  );
};

export default StationScreen;
