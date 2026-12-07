import { createContext, useContext, useReducer } from "react";

const CartContext = createContext(null);

// Cart Reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    // ADD TO CART
    case "ADD_TO_CART": {
      const existingItem = state.find(
        (item) => item._id === action.payload._id,
      );

      const quantity = action.payload.quantity || 1;

      if (existingItem) {
        return state.map((item) =>
          item._id === action.payload._id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item,
        );
      }

      return [
        ...state,
        {
          ...action.payload,
          quantity,
        },
      ];
    }

    // REMOVE FROM CART
    case "REMOVE_FROM_CART":
      return state.filter((item) => item._id !== action.payload._id);

    // CLEAR CART
    case "CLEAR_CART":
      return [];

    // UPDATE QUANTITY
    case "UPDATE_CART_ITEM_QUANTITY":
      return state.map((item) =>
        item._id === action.payload.product._id
          ? { ...item, quantity: Math.max(1, action.payload.quantity) }
          : item,
      );

    // INCREMENT QUANTITY
    case "INCREMENT_CART_ITEM_QUANTITY":
      return state.map((item) =>
        item._id === action.payload._id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      );

    // DECREMENT QUANTITY
    case "DECREMENT_CART_ITEM_QUANTITY":
      return state.map((item) =>
        item._id === action.payload._id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      );

    default:
      return state;
  }
};

// Cart Provider
function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  // Cart Actions

  const addToCart = (product) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
  };

  const removeFromCart = (product) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: product,
    });
  };

  const clearCart = () => {
    dispatch({
      type: "CLEAR_CART",
    });
  };

  const updateCartItemQuantity = (product, quantity) => {
    dispatch({
      type: "UPDATE_CART_ITEM_QUANTITY",
      payload: { product, quantity },
    });
  };

  const incrementCartItemQuantity = (product) => {
    dispatch({
      type: "INCREMENT_CART_ITEM_QUANTITY",
      payload: product,
    });
  };

  const decrementCartItemQuantity = (product) => {
    dispatch({
      type: "DECREMENT_CART_ITEM_QUANTITY",
      payload: product,
    });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        updateCartItemQuantity,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;

// Custom Cart Hook
export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};
