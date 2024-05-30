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
import React, { useEffect } from 'react';
import pusher from './pusherService';

function App() {
  onMessage(messaging, async (payload) => {
    console.log("Message received.", payload);
  });

  useEffect(() => {
    // Subscribe to the channel
    const channelName = `admin-send-order-to-rider-channel-123`;
    const channel = pusher.subscribe(channelName);

    // Bind to the event
    channel.bind('admin-send-order-to-rider-event', (data) => {
      console.log('Order notification received:', data);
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
