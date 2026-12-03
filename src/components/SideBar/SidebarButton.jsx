import React from 'react'
import Link from "next/link"
import { Icon } from "@iconify/react";
import"./sideBar.scss"

export default function SideBarButton({route, icon = "tabler:drone", routeActive, setRouteActive}) {

  const onclickFunction = () => {
    setRouteActive(routeActive)
  };

  return (
    <Link className='SideBarButton_content' href={route}>
        <button className='SideBarButton_button' onClick={onclickFunction}>
            <Icon className='SideBarButton_icon' icon = {icon} width="100%" height="100%" />
        </button>
    </Link>
  )
}
