import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SectionProvider } from "./context/SectionContext";

import HomePage from "./HomePage";
import About from "./About";
import Services from "./Services";
import News from "./News";
import Careers from "./Careers";
import Products from "./Products";
import Contact from "./Contact";
import DemoPage from "./DemoPage";
import Navbar from "./components/Navbar";
import FullPageScroll from "./FullPageScroll";
//import FloatingSocialBar from "./components/FloatingSocialBar";
import FloatingContactButton from "./components/FloatingContactButton";
import "./index.css";
//import UserList from "./components/UserList"; // Import UserList component


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <SectionProvider>
      <div className="flex flex-col h-screen">
        <Navbar />
        <div className="flex-1 min-h-0 relative">
          <Routes>
            <Route path="/demo" element={<DemoPage />} />
            <Route path="*" element={<FullPageScroll />} />
          </Routes>
        </div>
        {/*<FloatingSocialBar /> */}
        <FloatingContactButton />
        {/* <UserList />Uncomment to use UserList component */}
      </div>
      </SectionProvider>
    </BrowserRouter>
  </React.StrictMode>
);