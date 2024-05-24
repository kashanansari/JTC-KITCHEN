import React from "react";

const CustomerScreen = () => {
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
                  {orders.map((order) => (
                    <tr
                      key={order.orderId}
                      // className={
                      //   order.status === "completed" ? "blink-animation" : ""
                      // }
                    >
                      <td style={{background:"transparent"}}>{order.orderId}</td>
                      <td style={{background:"transparent"}}>{order.status}</td>
                    </tr>
                  ))}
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
                  {orders.map((order) => (
                    <tr key={order.orderId}>
                      <td>{order.orderId}</td>
                      <td>{order.status}</td>
                    </tr>
                  ))}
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
                  {orders.map((order) => (
                    <tr key={order.orderId}>
                      <td>{order.orderId}</td>
                      <td>{order.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerScreen;
