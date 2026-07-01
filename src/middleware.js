/*
    middleware callbacks
*/

/*
    // middleware object schema
    Middleware = {
        url: string || null,
        callback: express middleware callback
    }

    // export default middleware object list
    Middleware []
*/

function userSession(req, res, next){
    next()
}

export default [
    {
        url: null,
        callback: userSession
    }
]

