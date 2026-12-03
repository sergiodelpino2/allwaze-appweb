"use client";
import { createContext, useContext, useState } from "react";

const LayersContext = createContext();

export function LayersProvider({ children }) {

  const [newLayerInfo, setNewLayerInfo] = useState();
  const [activeLayers, setActiveLayers] = useState([]);
  const [activeLegends, setActiveLegends] = useState([]);

  return (
    <LayersContext.Provider value={{ newLayerInfo, setNewLayerInfo, activeLayers, setActiveLayers, activeLegends, setActiveLegends }}>
      {children}
    </LayersContext.Provider>
  );
}


export function useLayers() {
  return useContext(LayersContext);
}
