import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css'
import App from './App'
import ThemeProvider from "./context/theme/ThemeProvider";
import ProductProvider from "./context/product/ProductsProvider";
import CartProvider from "./context/cart/CartProvider";

// StrictMode: renders components twice in development to surface bugs early
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <ThemeProvider>
                <CartProvider>
                    <ProductProvider>
                        <App />
                    </ProductProvider>
                </CartProvider>
            </ThemeProvider>
        </BrowserRouter>
    </StrictMode>
);