//C:\Users\ashith shetty\OneDrive\Desktop\backup\EduTrack\Client\edutrack\src\context\CartContext.jsx
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { getCart } from "../User/services/userApi";

const CartContext = createContext();

export const CartProvider = ({
  children,
}) => {
  const [cartItems, setCartItems] = useState(
    []
  );

  const [cartIds, setCartIds] = useState(
    []
  );

  // ================= FETCH CART =================

  const fetchCart = async () => {
    try {
      const res = await getCart();

      // API may return either array or { items: [] }
      const items =
        res.data.items || res.data || [];

      setCartItems(items);

      // Store ids separately for instant sync
      setCartIds(
        items.map((item) =>
          String(item.course._id)
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

 useEffect(() => {
  const token = localStorage.getItem("token");

  if (token) {
    fetchCart();
  }
}, []);

  // ================= DERIVED COUNT =================

  const cartCount = cartItems.length;

  // ================= ADD ITEM =================

  const addItem = ({ course }) => {
    const id = String(course._id);

    // Prevent duplicates
    if (cartIds.includes(id)) return;

    // Update items instantly
    setCartItems((prev) => [
      ...prev,
      { course },
    ]);

    // Update ids instantly
    setCartIds((prev) => [...prev, id]);
  };

  // ================= REMOVE ITEM =================

  const removeItem = (courseId) => {
    const id = String(courseId);

    // Remove item instantly
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          String(item.course._id) !== id
      )
    );

    // Remove id instantly
    setCartIds((prev) =>
      prev.filter((item) => item !== id)
    );
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartIds,
        cartCount,
        addItem,
        removeItem,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () =>
  useContext(CartContext);