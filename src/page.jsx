/*
    root page component
*/

/*
    // page object schema
    Page = {
        url: string,
        root: ({ data }) => jsx || () => jsx,
        title: string,
        description: string,
        data: string | null 
    }

    // export default page object list
    Page []
*/

import React from "react"
import { useState } from "react"

function Home({ data }){
    const [ value, setValue ] = useState(data.value)
    return (
        <>
            <span>{data.title}</span>
            <p>{data.content}</p>
            <span>{value}</span>
            <button onClick={() => setValue(value + 1 )}>increment</button>
        </>
    )
}

function About(){
    return (
        <>
            <span className="text-blue-600">About Page</span>
            <p>Static content</p>
        </>
    )
}

function Contact({ data }){
    return (
        <>
            <span>{data.title}</span>
            <p>{data.content}</p>
        </>
    )
}

function Blog({ data }){
    return (
        <>
            <span>{data.title}</span>
            <p>{data.content}</p>
        </>
    )
}

export default [
    {
        url: "/",
        root: Home,
        title: "Home",
        description: "Home Page",
        data: "homeData"
    },

    {
        url: "/about",
        root: About,
        title: "About",
        description: "About Page",
        data: null
    },
    
    {
        url: "/contact",
        root: Contact,
        title: "Contact",
        description: "Contact Page",
        data: "contactData"
    },
    
    {
        url: "/blog/:id",
        root: Blog,
        title: "Blog",
        description: "Blog Page",
        data: "blogData"
    },
]

