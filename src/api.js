/*
    api callbacks
*/

/*
   // api object schema 
    Api = {
        url: string,
        method: get || post,
        callback: express api callback
    }
    
    // export default Api Object List
    Api []
*/

function users(req, res){

    res.json([
        {
            name:"Patrick",
            email:"p@mainModule.com"
        },
        {
            name:"Sarah",
            email:"s@mainModule.com"
        }
    ])
}
    
function user(req, res){

    res.json({
        name:req.params.id
    })
}

function posts(req, res){

    res.json([
        {
            name:"Js"
        },
        {
            name:"Css"
        }
    ])
}

function post(req, res){

    res.json({
        name:req.params.id
    })
}

export default [ 
    {
        url:"/api/users",
        method:"get",
        callback:users
    },

    {
        url:"/api/user/:id",
        method:"get",
        callback:user
    },

    {
        url:"/api/posts",
        method:"get",
        callback:posts
    },
    
    {
        url:"/api/post/:id",
        method:"get",
        callback:post
    }
]

