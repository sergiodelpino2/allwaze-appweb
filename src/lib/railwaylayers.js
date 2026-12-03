
import fs from "fs";
import path from "path";
import YAML from "yaml";

const configPath = path.join(process.cwd(), "src/var/layers/RailwayLayersConfig.yml");
const file = fs.readFileSync(configPath, "utf8");
const BaseMapLayersConfig = YAML.parse(file);

export default BaseMapLayersConfig;