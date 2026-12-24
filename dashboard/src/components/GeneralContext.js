import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: (uid, price, mode) => {},
  closeBuyWindow: () => {},
  orderVersion: 0,
  notifyOrderPlaced: () => {},
});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [selectedStockPrice, setSelectedStockPrice] = useState(0);
  const [selectedOrderMode, setSelectedOrderMode] = useState("BUY");
  const [orderVersion, setOrderVersion] = useState(0);

  const handleOpenBuyWindow = (uid, price, mode = "BUY") => {
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
    setSelectedStockPrice(price);
    setSelectedOrderMode(mode);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
    setSelectedStockPrice(0);
    setSelectedOrderMode("BUY");
  };

  const handleOrderPlaced = () => {
    setOrderVersion((version) => version + 1);
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        orderVersion,
        notifyOrderPlaced: handleOrderPlaced,
      }}
    >
      {props.children}
      {isBuyWindowOpen && (
        <BuyActionWindow
          uid={selectedStockUID}
          initialPrice={selectedStockPrice}
          mode={selectedOrderMode}
        />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
