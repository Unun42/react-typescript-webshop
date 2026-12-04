import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Cart from "./pages/cart/Cart";
import NotFound from "./pages/NotFound";
import DetailedProductPage from "./pages/detailedProductPage/DetailedProductPage";
import useProductsData from "./hooks/useProductsData";

function App() {
    // fetches products once for the whole app, so every route
    // (also direct links and refresh on /product/:id or /cart) gets the data
    useProductsData();

    return (
        <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/cart" element={<Cart />} />
            <Route path="/product/:id" element={<DetailedProductPage />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};
export default App;
