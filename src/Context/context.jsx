import { createContext, useContext, useState } from "react";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {

  const [card, setCard] = useState([]);

  const addCard = (product) => {
    setCard((prev) => [...prev, product]);
  };

  return (
    <ProductContext.Provider value={{ addCard, card }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProvider = () => useContext(ProductContext);