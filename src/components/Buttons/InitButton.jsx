'use client';

import React from 'react'
import { Icon } from "@iconify/react";
import { useRouter } from 'next/navigation';
import"./Buttons.global.scss"

export default function InitButton() {

    const router = useRouter();
    
  return (
    <button className="InitButton_container" onClick={() => router.push('/map')}>
        <div className="InitButton_text"> Iniciar Plataforma</div>
        <div className="InitButton_icon_container"><Icon className='InitButton_icon' icon={"akar-icons:chevron-right"}/></div>
    </button>
  )
}