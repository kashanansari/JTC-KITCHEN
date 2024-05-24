import "./assets/CSS/Style.css";
import "./assets/CSS/Responsive.css";
import { Route, Routes } from "react-router-dom";
import { Login } from "./Components";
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
        <Route path="/station" element={<StationScreen />} />
        <Route path="/coordinator" element={<CoordinatorScreen />} />
        <Route path="/customer" element={<CustomerScreen />} />
      </Routes>
    </>
  );
}

export default App;
