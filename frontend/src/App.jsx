import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import PlaceOrder from "./pages/PlaceOrder";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SearchBox from "./components/SearchBox";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SignUp from "./pages/Signup";
import EmailVerify from "./pages/EmailVerify";
import ResetPassword from "./pages/ResetPassword";
import MegaNavbar from "./components/MegaNavbar";
//import ProtectedRoute from "./components/ProtectedRoute.jsx";

import UserProfile from "./pages/UserProfile";
import ProductShowcase from "./pages/ProductShowcase/ProductShowcase.jsx";
import WishlistPage from "./pages/wishlistPage.jsx";
import SearchResults from "./pages/SearchResults.jsx";
import OrderDetails from "./pages/OrderDetails.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";
import ProductsBrowsePage from "./pages/ProductsBrowsePage.jsx";
import { useDispatch } from "react-redux";
import { fetchShopSettings } from "./features/settings/settingSlice.js";
import { useContext, useEffect } from "react";

import AboutThabioka from "./pages/AboutThabioka.jsx";
import PrivacyPolicyThabioka from "./pages/PrivacyPolicyThabioka.jsx";
import TermsConditionsThabioka from "./pages/TermsConditionsThabioka.jsx";
import FAQThabioka from "./pages/FAQThabioka.jsx";
import DeliveryReturnsThabioka from "./pages/DeliveryReturnsThabioka.jsx";
import WhatsAppFloating from "./components/WhatsAppInquire.jsx";
import { getGuestCart, getGuestWishlist } from "./utils/guestStore.js";
import { loadCart, setGuestCartState } from "./features/cart/cartSlice.js";
import { getWishlist, setGuestWishlistState } from "./features/wishlist/wishlistSlice.js";
import { AppContext } from "./context/AppContext.jsx";
import { getAllProducts } from "./features/product/productSlice";


const App = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { isLoggedin, userData, authLoading } = useContext(AppContext);
  const user = userData;
  const isHomePage = location.pathname === "/";

  useEffect(() => {
   if (authLoading) return; // wait until auth is checked

   if (!user) {
     dispatch(setGuestCartState(getGuestCart()));
     dispatch(setGuestWishlistState(getGuestWishlist()));
   } else {
     dispatch(loadCart());
     dispatch(getWishlist());
   }
 }, [user, authLoading, dispatch]);

 useEffect(() => {
   dispatch(getAllProducts());
 }, [dispatch]);


   useEffect(() => {
     dispatch(fetchShopSettings());
   }, [dispatch]);

   return (
     <>
       <div className={isHomePage ? "" : "container mx-auto px-4 sm:px-6 lg:px-8"}>
         {/* <ToastContainer position="top-right" autoClose={3000} /> */}
         {!isHomePage && <Navbar />}
         {!isHomePage && <MegaNavbar />}
         <SearchBox />


        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<Product />} />
          {/* Protected Pages */}
          <Route path="/cart" element={<Cart />} />

          <Route path="/wishlist" element={<WishlistPage />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/place-order" element={<PlaceOrder />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/email-verify" element={<EmailVerify />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/shop" element={<ProductShowcase />} />
          <Route path="/orders/:orderId" element={<OrderDetails />} />
          <Route path="/order-success/:orderId" element={<OrderSuccess />} />
          <Route path="/search" element={<SearchResults />} />
          {/* <Route path="/orders" element={<OrderPage />} /> */}
          <Route path="/about" element={<AboutThabioka />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyThabioka />} />
          <Route path="/terms" element={<TermsConditionsThabioka />} />
          <Route path="/faq" element={<FAQThabioka />} />
          <Route path="/delivery-returns" element={<DeliveryReturnsThabioka />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<ProductsBrowsePage />} />
          <Route path="/c" element={<ProductsBrowsePage />} />
          <Route path="/c/:categoryId" element={<ProductsBrowsePage />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;
