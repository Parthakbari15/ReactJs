import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import NotFound from "./Pages/NotFound";
import Navbar from "./Components/Navbar";
import Product from "./Pages/Products/Product";
import Men from "./Pages/Products/Men";
import Women from "./Pages/Products/Women";
import ProductDetails from "./Pages/Products/ProductDetails";

const App = () => {
  return (
    <div className=" bg-black h-screen w-screen text-white">
      <Navbar />
      <div className="flex justify-center h-screen  text-4xl font-bold">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Product />}>
            <Route path="men" element={<Men />} />
            <Route path="women" element={<Women />} />
            <Route path="/products/:id" element={<ProductDetails />} />{" "}
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
