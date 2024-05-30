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
import reduxApis from "./redux/api";
import { useDispatch } from "react-redux";

function App() {

  
  const dispatch = useDispatch();
  useEffect(() => {
    // Subscribe to the channel
    const channelName = `send-order-to-station-channel-1`;
    const channel = pusher.subscribe(channelName);

    // Bind to the event
    channel.bind('send-order-to-station-event', (data) => {
      console.log('Order notification received:', data?.data);
      if(data?.data == "station")
        {
          dispatch(reduxApis.getStationData("all"));
        }
        if(data?.data == "coordinator")
          {
        
          }
          if(data?.data == "customer")
            {
          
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
