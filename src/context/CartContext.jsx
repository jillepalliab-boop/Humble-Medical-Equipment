import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.items.find(
        i => i.product.id === action.product.id && i.mode === action.mode
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.product.id === action.product.id && i.mode === action.mode
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          {
            product: action.product,
            mode: action.mode, // 'buy' | 'rent'
            rentalDuration: action.rentalDuration || 'monthly',
            quantity: 1,
          },
        ],
      };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(
          i => !(i.product.id === action.id && i.mode === action.mode)
        ),
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(i =>
          i.product.id === action.id && i.mode === action.mode
            ? { ...i, quantity: Math.max(1, action.quantity) }
            : i
        ),
      };
    case 'UPDATE_RENTAL_DURATION':
      return {
        ...state,
        items: state.items.map(i =>
          i.product.id === action.id && i.mode === 'rent'
            ? { ...i, rentalDuration: action.duration }
            : i
        ),
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

const getInitialState = () => {
  try {
    const saved = localStorage.getItem('hme_cart');
    return saved ? JSON.parse(saved) : { items: [] };
  } catch {
    return { items: [] };
  }
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, getInitialState());

  useEffect(() => {
    localStorage.setItem('hme_cart', JSON.stringify(state));
  }, [state]);

  const getRentalPrice = (product, duration) => {
    switch (duration) {
      case 'daily':   return product.rentPriceDaily;
      case 'weekly':  return product.rentPriceWeekly;
      case 'monthly': return product.rentPriceMonthly;
      default:        return product.rentPriceMonthly;
    }
  };

  const getItemPrice = (item) => {
    if (item.mode === 'buy') return item.product.salePrice * item.quantity;
    return getRentalPrice(item.product, item.rentalDuration) * item.quantity;
  };

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce((sum, i) => sum + getItemPrice(i), 0);

  return (
    <CartContext.Provider value={{ ...state, dispatch, totalItems, totalPrice, getItemPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
