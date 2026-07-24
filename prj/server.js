
import express from "express"
import dotenv from "dotenv"
import pageRouter from "./page_router.jsx"
import apiRouter from "./api_router.js"
import middlewareRouter from "./middleware_router.js"
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const PORT = process.env.PORT || 3000
const app = express()

app.use(express.json())
app.use(express.static(path.join(__dirname, "..", "public")))
middlewareRouter(app)
apiRouter(app)
pageRouter(app)

app.listen(PORT, () => console.log("server listening on port "+PORT))

