"use client"
import { useRouter } from "next/navigation" //como link pero para componentes cliente, son hooks para la navegación entre páginas de la aplicación
import "./about.scss"
import { Icon } from '@iconify/react';

export default function Aboutpage () {
    const router = useRouter()
    return(
    <div className="About_container">
        <div className="About_actions">
            <button className="About_button" onClick={() => {
            router.push("./")
            }}>
                <Icon icon="akar-icons:chevron-left" width="24" height="24" className="About_button_icon"/>
                <div className="About_button_text">Volver a incio</div>
            </button>
        </div>
        <div className="About_text">
            <h1>About</h1>
        </div>
    </div>
    )
}