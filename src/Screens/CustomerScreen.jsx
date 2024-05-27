import React from "react";
import apis from "../services";
import { useQuery } from "@tanstack/react-query";

const CustomerScreen = () => {
  const {
    isLoading,
    error,
    refetch,
    data: { data: getCustomerData } = {},
  } = useQuery({
    queryKey: ["getCustomerDetail"],
    queryFn: () => apis.getCustomerData(),
    onError: (error) => {
      console.error("Error geting Order History:", error);
      // toast.error("Failed to fetch products. Please try again later.");
    },
  });

  const orders = [
    { orderId: "#1001", status: "Pending" },
    { orderId: "#1002", status: "Shipped" },
    { orderId: "#1003", status: "completed" },
    { orderId: "#1004", status: "Cancelled" },
    { orderId: "#1005", status: "Pending" },
    { orderId: "#1001", status: "Pending" },
    { orderId: "#1002", status: "Shipped" },
    { orderId: "#1003", status: "completed" },
    { orderId: "#1004", status: "Cancelled" },
    { orderId: "#1005", status: "Pending" },
    { orderId: "#1001", status: "Pending" },
    { orderId: "#1002", status: "Shipped" },
    { orderId: "#1003", status: "completed" },
    { orderId: "#1004", status: "Cancelled" },
    { orderId: "#1005", status: "Pending" },
  ];

  console.log("getCustomerDatagetCustomerData", getCustomerData);
  return (
    <>
      <div className="header-customer">
        <img src="/assets/images/infyom.png" alt="logo" />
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
                  {getCustomerData?.data?.pending?.orders?.map(
                    (orderPending, index) => (
                      <tr
                        key={orderPending?.id}
                        // className={
                        //   order.status === "completed" ? "blink-animation" : ""
                        // }
                      >
                        {console.log("orderPending", orderPending)}
                        <td style={{ background: "transparent" }}>
                          {orderPending?.id}
                        </td>
                        <td style={{ background: "transparent" }}>
                          {orderPending?.status === 0 && <>Pending</>}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div className="col-4 ">
            <div className="container-preparing">
              <p className="status-heading">Order In Preparing</p>
              {getCustomerData?.data?.preparing?.orders?.length > 0 ? (
                <table>
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getCustomerData?.data?.preparing?.orders?.map(
                      (orderPending, index) => (
                        <tr
                          key={orderPending?.id}
                          // className={
                          //   order.status === "completed" ? "blink-animation" : ""
                          // }
                        >
                          {console.log("orderPending", orderPending)}
                          <td style={{ background: "transparent" }}>
                            {orderPending?.id}
                          </td>
                          <td style={{ background: "transparent" }}>
                            {orderPending?.status === 0 && <>Pending</>}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              ) : (
                <p className="no-order-found">No Order Found</p>
              )}
            </div>
          </div>
          <div className="col-4 ">
            <div className="container-compelete">
              <p className="status-heading">Ready For Pickup</p>

              {getCustomerData?.data?.completed?.orders?.length > 0 ? (
                <table>
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getCustomerData?.data?.completed?.orders?.map(
                      (orderPending, index) => (
                        <tr
                          key={orderPending?.id}
                          // className={
                          //   order.status === "completed" ? "blink-animation" : ""
                          // }
                        >
                          {console.log("orderPending", orderPending)}
                          <td style={{ background: "transparent" }}>
                            {orderPending?.id}
                          </td>
                          <td style={{ background: "transparent" }}>
                            {orderPending?.status === 0 && <>Pending</>}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              ) : (
                <p className="no-order-found">No Order Found</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerScreen;
