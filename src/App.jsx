import "./assets/CSS/Style.css";
import "./assets/CSS/Responsive.css";
import { Route, Routes } from "react-router-dom";
import { Login, ProtectedRoute } from "./Components";
import {
  StationScreen,
  CoordinatorScreen,
  CustomerScreen,
} from "./Screens/index";
function App() {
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
