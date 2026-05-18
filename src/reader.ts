import fs from "fs"
import path from "path"

import { PackageJson } from "./types"

export function readPackageJson(folder: string){
    const packageJsonPath = path.join(folder, "package.json")

    const fileContents = fs.readFileSync(packageJsonPath, "utf-8")

    const parsedData = JSON.parse(fileContents)

    return parsedData
}