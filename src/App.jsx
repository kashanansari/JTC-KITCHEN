import "./assets/CSS/Style.css";
import "./assets/CSS/Responsive.css";
import { Route, Routes } from "react-router-dom";
import { Login, ProtectedRoute } from "./Components";
import {
  StationScreen,
  CoordinatorScreen,
  CustomerScreen,
} from "./Screens/index";
import { onMessage } from "firebase/messaging";
import { messaging } from "./firebase";
import React, { useEffect } from "react";
import pusher from "./pusherService";
import reduxApis from "./redux/api";
import { useDispatch, useSelector } from "react-redux";
import { setNewOrder } from "./redux/slice/CustomerSlice";

function App() {
  const dispatch = useDispatch();
  let { user } = useSelector((store) => store?.user);
  const { newOrder} = useSelector((store) => store.customer);

  console.log("useruseruser", user);
  useEffect(() => {
    // Subscribe to the channel
    const channelName = `send-order-to-station-channel-1`;
    const channel = pusher.subscribe(channelName);

    // Bind to the event
    channel.bind("send-order-to-station-event", (data) => {
      console.log("Order notification received:", data);

      if (data?.data == "order") {
        dispatch(reduxApis.getCustomerData());
        dispatch(setNewOrder( data?.id));
      }

      if (user?.type === "Station") {
        dispatch(reduxApis.getStationData("all"));
      } else if (user?.type === "Coordinator") {
        dispatch(reduxApis.getCoordinatorData("all"));
      }
    });

    // Cleanup the subscription on component unmount
    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Login />} />
        <Route path="/*" element={<Login />} />

        {/* <Route
          element={
            <ProtectedRoute allowedRoles={["Station"]} redirectTo="/station" />
          }
        > */}
        <Route path="/station" element={<StationScreen />} />
        {/* </Route> */}

        {/* <Route
          element={
            <ProtectedRoute
              allowedRoles={["Coordinator"]}
              redirectTo="/coordinator"
            />
          }
        > */}
        <Route path="/coordinator" element={<CoordinatorScreen />} />
        {/* </Route> */}

        {/* <Route element={<ProtectedRoute />}> */}
        {/* <Route path="/station" element={<StationScreen />} />
          <Route path="/coordinator" element={<CoordinatorScreen />} /> */}
        <Route path="/customer" element={<CustomerScreen />} />
        {/* </Route> */}
      </Routes>
    </>
  );
}

export default App;
