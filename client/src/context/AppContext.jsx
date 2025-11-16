import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(true);
  const [isSeller, setIsSeller] = useState(false);

  // state for displaying and hiding login form
  const [showUserLogin, setShowUserLogin] = useState(false);

  // currency symbol
  const currency = import.meta.env.VITE_CURRENCY;

  // state for all products
  const [products, setProducts] = useState([]);

  // state for cart data
  const [cartItems, setCartItems] = useState({});

  // State for search query
  const [searchQuery, setSearchQuery] = useState({});

  // function for fetching all products from assets
  const fetchProducts = async () => {
    setProducts(dummyProducts);
  };

  // Add product to a cart
  const addToCart = (itemID) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemID]) {
      cartData[itemID] += 1;
    } else {
      cartData[itemID] = 1;
    }
    setCartItems(cartData);
    toast.success("Added to Cart");
  };

  // update item cart
  const updateCartItem = (itemID, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemID] = quantity;
    setCartItems(cartData);
    toast.success("Cart Updated");
  };

  // Remove from cart
  const removeFromCart = (itemID) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemID]) {
      cartData[itemID] -= 1;
      if (cartData[itemID] === 0) {
        delete cartData[itemID];
      }
    }
    toast.success("Remove from Cart");
    setCartItems(cartData);
  };

  // Total cart Item function
  const getCartCount = () => {
    let totalCount = 0;
    for (const item in cartItems) {
      totalCount += cartItems[item];
    }
    return totalCount;
  };

  // Total cart amount function
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      let itemInfo = products.find((product) => product._id === items);
      if (cartItems[items] > 0) {
        totalAmount += itemInfo.offerPrice * cartItems[items];
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };

  // useEffect for product fetching
  useEffect(() => {
    fetchProducts();
  }, []);

  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsSeller,
    showUserLogin,
    setShowUserLogin,
    fetchProducts,
    products,
    currency,
    addToCart,
    updateCartItem,
    removeFromCart,
    cartItems,
    searchQuery,
    setSearchQuery,
    getCartCount,
    getCartAmount,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
