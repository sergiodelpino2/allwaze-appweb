import Link from "next/link"
import"./FooterApp.scss"
import config from "@/lib/config";

export default function Footerapp() {
  return (
  <div className="Footerapp_container">
    <div className="Footerapp_description">{config.metadata.description}</div>
    <Link className='Footerapp_link' href="/about">About</Link>
  </div>
  )
}