"use client"
import React, { useEffect, useRef, useState } from 'react'
import { useLayers } from "@/context/LayersContext";
import ExpandButton from '@/components/Buttons/ExpandButton';
import LayerButton from '@/components/Buttons/LayerButton';
import"./LayerList.scss"

export default function LayerList({railwaylayers=[]}) {

  const { activeLayers, setNewLayerInfo } = useLayers();

  const [expanded, setExpanded] = useState(false);

  const handleExpanded= () => {
    setExpanded(!expanded)
  };

  const handleSelectLayer = () => {
    setNewLayerInfo({
      action: "add",
      layer: "railwaylink"
    })
  };
  
  const deleteLayers = () => {
    setNewLayerInfo({
      action: "remove",
      layer: "railwaylink"
    })
  };

  return (
    <div className="LayerList_container">
      {expanded ?
      <div className="LayerList_layersContainer">
        <div className="LayerList_header">
          <div className="LayerList_header_text">Lista de capas disponibles:</div>
        </div>
        <div className="LayerList_list">
            {railwaylayers.map((option) => (
              <div className="LayerList_itemlist" key={option.name}>
                <div className="LayerList_itemlist_name">{option.legend}</div>
                <div className="LayerList_itemlist_button"><LayerButton setNewLayerInfo={setNewLayerInfo} action={"add"} name={option.name}/></div>
                <div className="LayerList_itemlist_button"><LayerButton setNewLayerInfo={setNewLayerInfo} action={"remove"} name={option.name}/></div>
              </div>
            )) }
        </div>
      </div>
      :<></>}
      <div className="LayerList_header_expand">
        <ExpandButton expanded = {expanded} handleExpanded = {handleExpanded}/>
      </div>
      {/* {MapLayersConfig.layersAvaliable.map((type) => (
        <div className="layerlist_types" key={type}>
          <ConfigsTitle text = {type}/>
          {MapLayersConfig[type].map((option) => (
            <LayerButton handleSelectLayer = {handleSelectLayer} option = {option} key={option.name} reset={resetButtons} setResetButtons={setResetButtons} _active = {activeLayers.some((layer) => layer.name === option.name)}/>
          ))}
        </div>
      ))}
      <DeleteLayersButton deleteLayers = {deleteLayers} setResetButtons={setResetButtons}/> */}
    </div>
  )
}