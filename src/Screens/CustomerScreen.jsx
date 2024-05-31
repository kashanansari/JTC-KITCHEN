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
  return (
    < >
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

              <table>
                <thead>
                  <tr>
                    <th>ORDER ID</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {customer?.pending?.orders?.length > 0 ? (
                    customer?.pending?.orders.map(
                      (orderPending, index) => (
                        <tr key={orderPending?.id}>
                          {console.log("orderPending", orderPending)}
                          <td style={{ background: "transparent" }}>
                            {orderPending?.id}
                          </td>
                          <td style={{ background: "transparent" }}>
                            {orderPending?.status === 0 && <>Pending</>}
                          </td>
                        </tr>
                      )
                    )
                  ) : (
                    <p className="no-order-found">
                      No orders are currently on pending.
                    </p>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div className="col-4 ">
            <div className="container-preparing">
              <p className="status-heading">Order In Preparing</p>
              
                <table>
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>

                  {customer?.preparing?.orders?.length > 0 ? (
                    customer?.preparing?.orders.map(
                      (orderPending, index) => (
                        <tr key={orderPending?.id}>
                          {console.log("orderPending", orderPending)}
                          <td style={{ background: "transparent" }}>
                            {orderPending?.id}
                          </td>
                          <td style={{ background: "transparent" }}>
                            {orderPending?.status === 2 && <>Pending</>}
                          </td>
                        </tr>
                      )
                    )
                  ) : (
                    <p className="no-order-found">
                      No orders are currently on preparing.
                    </p>
                  )}
                  </tbody>
                </table>
           
            </div>
          </div>
          <div className="col-4 ">
            <div className="container-compelete">
              <p className="status-heading">Ready For Pickup</p>

    
                <table>
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                  {customer?.completed?.orders?.length > 0 ? (
                    customer?.completed?.orders.map(
                      (orderPending, index) => (
                        <tr key={orderPending?.id}>
                          {/* {console.log("orderPending", orderPending)} */}
                          <td style={{ background: "transparent" }}>
                            {orderPending?.id}
                          </td>
                          <td style={{ background: "transparent" }}>
                            {orderPending?.status === 4 && <>Completed</>}
                          </td>
                        </tr>
                      )
                    )
                  ) : (
                    <p className="no-order-found">
                      No orders are currently on Completed.
                    </p>
                  )}
                  </tbody>
                </table>
              {/* ) : (
                <p className="no-order-found">No Order Found</p>
              )} */}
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