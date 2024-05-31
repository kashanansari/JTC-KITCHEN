import React, { useEffect, useState } from "react";
import apis from "../services";
import { useQuery } from "@tanstack/react-query";
import reduxApis from "../redux/api";
import { messaging } from "../firebase";
import { getMessaging, getToken } from "firebase/messaging";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaMaximize, FaMinimize } from "react-icons/fa6";

const CustomerScreen = () => {
  let { user } = useSelector((store) => store.user);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { customer, loading ,newOrder} = useSelector((store) => store.customer);
  console.log("GET CUSTOMER DATA THROUGH REDUX API ", customer);
  console.log("newOrdernewOrder",newOrder)

  const fetchCustomerData = () => {
    dispatch(reduxApis.getCustomerData());
  };
  useEffect(() => {
    fetchCustomerData();
  }, []);

  // const {
  //   isLoading,
  //   error,
  //   refetch,
  //   data: { data: getCustomerData } = {},
  // } = useQuery({
  //   queryKey: ["getCustomerDetail"],
  //   queryFn: () => apis.getCustomerData(),
  //   onError: (error) => {
  //     console.error("Error geting Order History:", error);
  //     // toast.error("Failed to fetch products. Please try again later.");
  //   },
  // });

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

  const [isFullscreen, setIsFullscreen] = useState(false);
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

  const [isAnimatingPending, setIsAnimatingpending] = useState(false);
  const [isAnimatingPreparing, setIsAnimatingPreparing] = useState(false);
  const [isAnimatingCompleted, setIsAnimatingCompleted] = useState(false);

  useEffect(() => {
    if (customer?.pending?.orders?.length > 0) {
      setIsAnimatingpending(true);
      const timeout = setTimeout(() => setIsAnimatingpending(false), 2000);
      return () => clearTimeout(timeout);
    }
  }, [customer?.pending?.orders]);

  useEffect(() => {
    if (customer?.pending?.orders?.length > 0) {
      setIsAnimatingPreparing(true);
      const timeout = setTimeout(() => setIsAnimatingPreparing(false), 2000);
      return () => clearTimeout(timeout);
    }
  }, [customer?.preparing?.orders]);

  useEffect(() => {
    if (customer?.pending?.orders?.length > 0) {
      setIsAnimatingCompleted(true);
      const timeout = setTimeout(() => setIsAnimatingCompleted(false), 2000);
      return () => clearTimeout(timeout);
    }
  }, [customer?.completed?.orders]);


  return (
    <>
      <div className="header-customer">
        <img src="/assets/images/infyom.png" alt="logo" />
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
        {/* <button>Logout</button> */}
      </div>
      <div className="container mt-2 mb-5" id="customer">
        <div className="row">
          <div className="col-4 ">
            <div className="container-pending">
              <p className="status-heading">Order In Pending</p>
              <div className="list">
                <div className="list-wrap">
                  <div className="list-title">
                    <ul>
                      <li>ORDER ID</li>
                      <li>STATUS</li>
                    </ul>
                  </div>
                  <div className="list-data">
                    {customer?.pending?.orders?.length > 0 ? (
                      customer?.pending?.orders
                        .slice()
                        .reverse()
                        .map((orderPending, index) => (
                          <>
                            {index === 0 ? (
                              <div
                                className="parent "
                                style={{ background: "",}}
                              >
                                <div
                                  className={`parent-wrap  ${
                                    isAnimatingPending ? "table-animation" : ""
                                  }`}
                                >
                                  <div style={{}}>{orderPending?.id}</div>
                                  <div
                                    style={
                                      {
                                        //   flex: 2,
                                        //   border: "1px solid #000",
                                      }
                                    }
                                  >
                                    {orderPending?.status === 0 && <>Pending</>}
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div
                                className="parent"
                                style={{ height: "50px" }}
                              >
                                <div className="parent-wrap">
                                  <div style={{}}>{orderPending?.id}</div>
                                  <div style={{}}>
                                    {orderPending?.status === 0 && <>Pending</>}
                                  </div>
                                </div>
                              </div>
                            )}
                          </>
                        ))
                    ) : (
                      <p className="no-order-found">
                        No orders are currently on pending.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-4 ">
            <div className="container-preparing">
              <p className="status-heading">Order In Preparing</p>

              <div className="list">
                <div className="list-wrap">
                  <div className="list-title">
                    <ul>
                      <li>ORDER ID</li>
                      <li>STATUS</li>
                    </ul>
                  </div>
                  <div className="list-data">
                    {customer?.preparing?.orders?.length > 0 ? (
                      customer?.preparing?.orders
                        .slice()
                        .reverse()
                        .map((orderPending, index) => (
                          <>
                            {index === 0 ? (
                              <div
                                className="parent "
                                style={{ background: "" ,}}
                              >
                                <div
                                  className={`parent-wrap ${
                                    isAnimatingPreparing
                                      ? "table-animation"
                                      : ""
                                  }`}
                                >
                                  <div
                                    style={
                                      {
                                        //   flex: 1,
                                        //   border: "1px solid #000",
                                      }
                                    }
                                  >
                                    {orderPending?.id}
                                  </div>
                                  <div
                                    style={
                                      {
                                        //   flex: 2,
                                        //   border: "1px solid #000",
                                      }
                                    }
                                  >
                                    {orderPending?.status === 2 && <>Preparing</>}
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div
                                className="parent"
                                style={{ height: "50px" }}
                              >
                                <div className="parent-wrap">
                                  <div style={{}}>{orderPending?.id}</div>
                                  <div style={{}}>
                                    {orderPending?.status === 2 && <>Preparing</>}
                                  </div>
                                </div>
                              </div>
                            )}
                          </>
                        ))
                    ) : (
                      <p className="no-order-found">
                        No orders are currently on Preparing.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-4 ">
            <div className="container-compelete">
              <p className="status-heading">Ready For Pickup</p>
              <div className="list">
                <div className="list-wrap">
                  <div className="list-title">
                    <ul>
                      <li>ORDER ID</li>
                      <li>STATUS</li>
                    </ul>
                  </div>
                  <div className="list-data">
                    {customer?.completed?.orders?.length > 0 ? (
                      customer?.completed?.orders
                        .slice()
                        .reverse()
                        .map((orderPending, index) => (
                          <>
                            {index === 0 ? (
                              <div
                                className="parent "
                                style={{ background: "" ,color:""}}
                              >
                                <div
                                  className={`parent-wrap ${
                                    isAnimatingCompleted
                                      ? "table-animation"
                                      : ""
                                  }`}
                                >
                                  <div
                                    style={
                                      {
                                        //   flex: 1,
                                        //   border: "1px solid #000",
                                      }
                                    }
                                  >
                                    {orderPending?.id}
                                  </div>
                                  <div
                                    style={
                                      {
                                        //   flex: 2,
                                        //   border: "1px solid #000",
                                      }
                                    }
                                  >
                                    {orderPending?.status === 4 && <>Completed</>}
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div
                                className="parent"
                                style={{ height: "50px" }}
                              >
                                <div className="parent-wrap">
                                  <div style={{}}>{orderPending?.id}</div>
                                  <div style={{}}>
                                    {orderPending?.status === 4 && <>Completed</>}
                                  </div>
                                </div>
                              </div>
                            )}
                          </>
                        ))
                    ) : (
                      <p className="no-order-found">
                        No orders are currently on Completed.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerScreen;


// {getCustomerData?.data?.completed?.orders?.map(
//   (orderPending, index) => (
//     <tr
//       key={orderPending?.id}
//       // className={
//       //   order.status === "completed" ? "blink-animation" : ""
//       // }
//     >
//       {console.log("orderPending", orderPending)}
//       <td style={{ background: "transparent" }}>
//         {orderPending?.id}
//       </td>
//       <td style={{ background: "transparent" }}>
//         {orderPending?.status === 4 && <>Completed</>}
//       </td>
//     </tr>
//   )
// )}