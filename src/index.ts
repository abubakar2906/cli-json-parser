import { readPackageJson } from "./reader"
import { analyzeSecurity } from "./security"
import { formatPackageData, formatWarnings } from "./formatter"
import { print } from "./printer"

const folder = process.argv[2] || "./"

const packageData = readPackageJson(folder)

const warnings = analyzeSecurity(packageData)

const formattedWarnings = formatWarnings(warnings)

const formattedOutput = formatPackageData(packageData)

console.log(warnings)

print(formattedOutput)