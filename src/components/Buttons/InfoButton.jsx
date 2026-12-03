'use client';
import React from 'react'
import { Icon } from "@iconify/react";
import { useRouter } from 'next/navigation';
import"./Buttons.global.scss"

export default function InfoButton() {

    const router = useRouter();
    
  return (
    <button className="InfoButton_container" onClick={() => router.push('/about')}>
        <div className="InfoButton_text">SABER MÁS</div>
        <div className="InfoButton_icon_container"><Icon className='InfoButton_icon' icon={"akar-icons:chevron-down"}/></div>
    </button>
  )
}