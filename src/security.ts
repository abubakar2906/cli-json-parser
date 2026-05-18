import { PackageJson } from "./types"

export function analyzeSecurity(data: PackageJson){
    const warnings: string[] = []

    const scripts = data.scripts || {}

    const dependencies = {
        ...data.dependencies,
        ...data.devDependencies
    }

    const dangerousScripts = [
        "preinstall",
        "install",
        "postinstall"
    ]

    for(const scriptName of dangerousScripts) {
        if(scripts[scriptName]){
            warnings.push(
                `[WARNING] ${scriptName} script detected`
            )
        }
    }

    for(const [name, version] of Object.entries(dependencies)) {
        if(version === "latest"){
            warnings.push(
                `[WARNING] ${name} uses latest version`
            )
        }
        if(
            version.startsWith("git") ||
            version.includes("github")
        ){
            warnings.push(
                `[WARNING] ${name} uses Git dependency`
            )
        }
        if(version.startsWith("file:")){
            warnings.push(
                `[WARNING] ${name} uses local file dependency`
            )
        }
    }

    return warnings

}