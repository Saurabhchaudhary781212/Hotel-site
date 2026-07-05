import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../Components/Navbar";

import Home from "../Pages/Home";
import Hotels from "../Pages/Hotels.jsx";
import HotelDetails from "../Pages/HotelDetails.jsx";
import Wishlist from "../Pages/Wishlist.jsx";
import Contact from "../Pages/Contact.jsx";
import TP from "../Pages/Children/TP.jsx";
import FB from "../Pages/Children/FB.jsx";
import IG from "../Pages/Children/IG.jsx";
import NotFound from "../Pages/NotFound.jsx";

export default function Routing() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/hotels" element={<Hotels />} />

        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/hotel/:id" element={<HotelDetails />} />

        <Route path="/contact" element={<Contact />}>

          <Route path="tp" element={<TP />} />
          <Route path="fb" element={<FB />} />
          <Route path="ig" element={<IG />} />

        </Route>

        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  );
}