import routes from "../src/page.jsx"
import data from "../src/data.js"
import layout from "./layout.js"
import React from "react"
import { renderToString } from "react-dom/server"
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import { exec } from "child_process"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.join(__dirname, "..", "dist")

if(fs.existsSync(rootDir)){
    fs.rmSync(rootDir, { recursive: true })
}

// generate main.js and style.css files
exec("npx esbuild ./prj/main.jsx --bundle --outfile=./dist/main.js && npx @tailwindcss/cli -i ./prj/style.css -o ./dist/style.css", err => {

    if(!err){

        // generate only static pages 
        routes.forEach(async route => {
            if(!route.url.includes(":")){
                const basename = path.basename(route.url)||"index"
                const filename = basename+".html"  
                const dirname = path.join(rootDir, path.dirname(route.url))
                const param = route.data ? await data[route.data]() : null
                const Root = route.root
                const page = layout({
                    title:route.title,
                    description:route.description,
                    data:param ? JSON.stringify(param) : null,
                    root:param ? renderToString(<Root data={param}/>) : renderToString(<Root/>)
                })
                fs.mkdirSync(dirname, { recursive: true })
                fs.writeFileSync(path.join(dirname, filename), page)
            }
        })

        // copy static assets
        fs.cpSync(path.join(__dirname, "..", "public"), rootDir, { recursive: true })
    }
})


