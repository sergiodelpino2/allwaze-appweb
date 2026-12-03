import "./globals.scss";
import InitButton from "@/components/Buttons/InitButton";
import InfoButton from "@/components/Buttons/InfoButton";
import config from "@/lib/config";

export default async function Homepage () {
  return (
  <div className="homepage_global">
    <div className="homepage_items">
      <div className="homepage_appname"></div>
      <div className="homepage_description">
          {config.metadata.description}
      </div>
      <div className="homepage_init_button">
          <InitButton/>
      </div>
      <div className="homepage_info_button">
          <InfoButton/>
      </div>
    </div>
  </div>
  )
}