/*
    data parameter for root page component from page.jsx
*/

/*
    // data function schema
    (req: Object) => Promise <Object>

    // export default object of data function
*/

async function homeData(){

    return {
        value: 12,
        title: "Home",
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    }
}

async function aboutData(){

    return {
        title: "About",
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    }
}

async function contactData(){

    return {
        title: "Contact",
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    }
}

async function blogData(req){

    return {
        title: req.params.id,
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    }
}

export default { homeData, aboutData, contactData, blogData }

