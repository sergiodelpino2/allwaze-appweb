'use client';
import React from 'react'
import { Icon } from "@iconify/react";
import"./Buttons.global.scss"

export default function ExpandButton({expanded, handleExpanded}) {
    
  return (
    <button className="ExpandButton_container" onClick={handleExpanded}>
        <div className="ExpandButton_icon_container"><Icon className='ExpandButton_icon' icon={expanded ? "akar-icons:chevron-left":"akar-icons:chevron-right"}/></div>
    </button>
  )
}