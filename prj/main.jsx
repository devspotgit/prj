import routes from "../src/page.jsx"
import { hydrateRoot } from "react-dom/client"
import React from "react"

const root = document.querySelector("#root")
const currentRoute = window.location.pathname.split("/")

for(const route of routes){
    let match = true
    const routePath = route.url.split("/")
    if(currentRoute.length == routePath.length){
        for(let index = 0; index < currentRoute.length; index++){
            if(routePath[index][0] != ":" ){
                if(routePath[index] != currentRoute[index]){
                    match = false
                    break
                }
            } 
        }
        if(match){
            const Root = route.root
            hydrateRoot(root, route.data ? <Root data={data}/> : <Root/>)
            break
        }
    }
}


