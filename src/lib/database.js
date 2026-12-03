import fs from "fs";
import path from "path";

export function readCSV(filePath) {
    const absolutePath = path.join( process.cwd(), filePath);
    return fs.readFileSync(
        absolutePath,
        "utf8"
    );

}