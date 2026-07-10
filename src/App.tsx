import { Routes, Route } from "react-router-dom";
import Intro from "@/components/Intro/Intro";
import Layout from "@/components/Layout/Layout";
import Home from "@/pages/Home/Home";
import Products from "@/pages/Products/Products";
import ProductDetail from "@/pages/ProductDetail/ProductDetail";
import Cart from "@/pages/Cart/Cart";
import Checkout from "@/pages/Checkout/Checkout";
import News from "@/pages/News/News";
import StoreInfo from "@/pages/StoreInfo/StoreInfo";
import Contact from "@/pages/Contact/Contact";
import InfoPage from "@/pages/Info/InfoPage";
import NotFound from "@/pages/NotFound/NotFound";

export default function App() {
  return (
    <>
      <Intro />
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/news" element={<News />} />
        <Route path="/store" element={<StoreInfo />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/info/:slug" element={<InfoPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </>
  );
}
