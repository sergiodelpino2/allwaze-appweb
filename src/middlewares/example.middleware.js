import { getExampleDatabaseFile } from "@/libs/example.lib";

const middleware = module.exports = {};

middleware.addIdtoJson = async () => {
    const file = await getExampleDatabaseFile("example")
    return await Promise.all(file.map(middleware.addID));
}

middleware.addID = async (item) => {
    item["id"] = Math.random()
    return item
}