import SideBarButton from './SidebarButton';
import"./sideBar.scss"

export default function SideBar({setRouteActive}) {
  return (
    <nav className="SideBar_container">
      <SideBarButton route = {{ pathname: '/dashboard/layers', query: {} }} icon = {"tabler:layers-selected-bottom"} routeActive = {"layers"} setRouteActive={setRouteActive}/>
      <SideBarButton route = {{ pathname: '/dashboard/operation', query: {} }} icon = {"tabler:route"} routeActive = {"operation"} setRouteActive={setRouteActive}/>
      <SideBarButton route = {{ pathname: '/dashboard/weather', query: {} }} icon = {"tabler:sun-wind"} routeActive = {"weather"} setRouteActive={setRouteActive}/>
      {/* <SideBarButton route = {{ pathname: '/dashboard/routes', query: { type: 'wms' } }} /> */}
    </nav>
  )
}


// https://icon-sets.iconify.design/tabler/drone/
// https://icon-sets.iconify.design/tabler/sun-wind/