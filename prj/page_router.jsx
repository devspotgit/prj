import routes from "../src/page.jsx"
import data from "../src/data.js"
import layout from "./layout.js"
import React from "react"
import { renderToString } from "react-dom/server"

function router(app){
    routes.forEach(route => {
        app.get(route.url, async (req, res) => {
            const param = route.data ? await data[route.data](req) : null
            const Root = route.root
            const page = layout({ 
                title:route.title,
                description:route.description,
                data:param ? JSON.stringify(param) : null,
                root:param ? renderToString(<Root data={param}/>) : renderToString(<Root/>)
            })
            res.send(page)
        })
    })
}

export default router
