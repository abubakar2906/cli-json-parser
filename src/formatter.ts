import { PackageJson } from "./types"

export function formatPackageData(data: PackageJson) {
    const scripts = data.scripts || {}

    const dependencies = data.dependencies || {}

    const devDependencies = data.devDependencies || {}

    let output = ""

    output += `Project: ${data.name || "Unknown"}\n`

    output += `Version: ${data.version || "Unknown"}\n\n`

    output += "Scripts\n"
    output += "--------\n"
    for (const [name, version] of Object.entries(dependencies)) {

        output += `${name}: ${version}\n`

    }

    output += "\nDev Dependencies\n"

    output += "----------------\n"

    for (const [name, version] of Object.entries(devDependencies)) {

        output += `${name}: ${version}\n`

    }

    return output

}

export function formatWarnings(warnings: string[]) {
  let output = "\nSecurity Warnings\n"
  output += "-----------------\n"

  if (warnings.length === 0) {
    output += "No warnings detected\n"
    return output
  }

  for (const warning of warnings) {
    output += `${warning}\n`
  }

  return output
}