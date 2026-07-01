import routes from "../src/middleware.js"

function router(app){
    routes.forEach(route => {
        if(route.url){
            app.use(route.url, route.callback)
        }
        else{
            app.use(route.callback)
        }
    })
}

export default router

