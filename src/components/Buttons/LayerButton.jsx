'use client';
import React from 'react'
import { Icon } from "@iconify/react";
import"./Buttons.global.scss"

export default function LayerButton({setNewLayerInfo, action, name}) {
    
  return (
    <button className="LayerButton_container" onClick={() => setNewLayerInfo({ action: action, layer: name })}>
        <div className="LayerButton_icon_container"><Icon className='LayerButton_icon' icon={action==="add" ? "akar-icons:plus":"akar-icons:trash-can"}/></div>
    </button>
  )
}