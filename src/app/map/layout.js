import "./map.globals.scss";
import HeaderApp from "@/components/HeaderApp/HeaderApp";
import FooterApp from "@/components/FooterApp/FooterApp";
import { LayersProvider } from "@/context/LayersContext";
import LayerList from '@/components/LayerList/LayerList';
import railwaylayers from "@/lib/railwaylayers";
  
export default function MapLayout({ children }) {

  return (
    <LayersProvider>
      <div className="Maplayout_container">
        <HeaderApp/>
        <LayerList railwaylayers={railwaylayers.railwaylayersParameters}/>
        {children}
        <FooterApp/>
      </div>
    </LayersProvider>
  )
}

