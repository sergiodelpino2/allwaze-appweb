import fs from "fs";
import path from "path";
import YAML from "yaml";

const configPath = path.join(process.cwd(), "src/var/config/config.yml");

const file = fs.readFileSync(configPath, "utf8");

const config = YAML.parse(file);

export default config;