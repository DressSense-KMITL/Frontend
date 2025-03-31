import React from "react";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AboutUs from "./pages/AboutUs";
import Profile from "./pages/Profile";
import AddDevice from "./pages/AddDevice";
import MqttComponent from "./Components/MQTTcomponent";
import { LineGraph } from "./Components/ChartTest";
import "./index.css";

const App = () => {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/AddDevice" element={<AddDevice />} />
        <Route path="/MqttComponent" element={<MqttComponent />} />
        <Route path="/LineGraph" element={<LineGraph />} />
        
      </Routes>
  );
};

export default App;
