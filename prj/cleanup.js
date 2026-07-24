import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

if(fs.existsSync(path.join(__dirname, "..", "dist"))){
    fs.rmSync(path.join(__dirname, "..", "dist"), { recursive: true })
}

if(fs.existsSync(path.join(__dirname, "index.js"))){
    fs.rmSync(path.join(__dirname, "index.js"))
}

if(fs.existsSync(path.join(__dirname, "..", "public", "main.js"))){
    fs.rmSync(path.join(__dirname, "..", "public", "main.js"))
}

if(fs.existsSync(path.join(__dirname, "..", "public", "main.js.map"))){
    fs.rmSync(path.join(__dirname, "..", "public", "main.js.map"))
}

if(fs.existsSync(path.join(__dirname, "..", "public", "style.css"))){
    fs.rmSync(path.join(__dirname, "..", "public", "style.css"))
}



