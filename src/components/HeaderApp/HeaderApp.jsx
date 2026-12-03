import React from "react";
import Link from "next/link";
import Image from "next/image";
import config from "@/lib/config";
import "./headerApp.scss";

export default function HeaderApp() {
  const datetime = new Date();
  return (
    <nav className="HeaderApp">
      <div className="HeaderApp_logo_container"><Image className="HeaderApp_logo" src={config.branding.logo} alt="Logo Ineco" width={100} height={40} priority/></div>
      <div className="HeaderApp_name_container"><Link className="HeaderApp_titlelink" href="/">{config.metadata.title}</Link></div>
      <div className="HeaderApp_info_container">
          <div className="HeaderApp_datetimeInfo">
          {new Date().toLocaleString(
            "es-ES",
            {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }
          )}
          </div>
      </div>
    </nav>
  );
}