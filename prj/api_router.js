import routes from "../src/api.js" 

function router(app){
    routes.forEach(route => {
        if(route.method == "get"){
            app.get(route.url, route.callback)
        }
        else if(route.method == "post"){
            app.post(route.url, route.callback)
        } 
    })
}

export default router

