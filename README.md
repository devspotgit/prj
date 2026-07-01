# prj
PRJ is a minimalist javascript SSR web framework based on **express and react**.

The project exposes the following **mandatory** folder.

## prj folder
This folder hold the core logic of the project, **it's not to be changed**.

## src folder
This folder is where the dev logic code sit. 

It contains the following:

### page.jsx file
The file is **mandatory** or must content the details for each page.

Each page is represented by a single object following the schema below. 

```js
Page = {
    url: string,
    root: ({data}) => jsx || () => jsx,
    title: string,
    description: string,
    data: string || null
}
```

- **url:** the page route can be static or dynamic, it follows express convention for dynamic route, static route: **/about**, dynamic route: **/user/:id**

- **root:** is a react component and represent the root of the page, the component can have only one single prop called **data** which is an object that will be used to populate the root component.

- **title:** is the page title

- **description:** meta page description

- **data:** the function name that will return the prop data object. Refer to section **data.js file** for more details. Can be **null** is the page content is fully static.

All attributes in the page object are **mandatory**. 

The file must **default export** all the page objects as **an array**.

```js
export default [
    {
        ...
    },

    {
        ...
    }
]
```

### data.js file
Each **data prop** mentioned above in the page object is an object return by data function. The data.js file is a collection function returning a prop object for the corresonding page. Each function has the following prototype:

```js
(req: Object) => Promise <Object>
```

- **req:** represents the request object from **express**.

- The function must be **asynchronous** and resolve with a single object which will be passed the root react component from the page object as a prop called **data**. 

The file must **default export** an object listing all the function defined in the page.

```js
export default {
    homeData,
    aboutData,
    ...
}
```

If no function is defined export default an empty object.

```js
export default {}
```

### api.js file

The is a collection of api object. Each object has the following schema:

```js
Api = {
    url: string,
    method: get || post,
    callback: express api callback
}
```

- **url:** the api url, can be static or dynamic following express convention.

- **method:** this framework supports only two type of http methods: **get and post**

- **callback:** this is a express callback, it takes **the request and the response object** as parameters. Refer to **express documentation** for more details.

The file must **export default** an array of api object.

```js
export default [
    {
        ...
    },

    {
        ...
    }
]
```

If no api is used return empty array.

```js
export default []
```

### middleware.js file

The file is a callection of middleware object, each object must be defined as followed:

```js
Middleware = {
    url: string || null,
    callback: express middleware callback
}
```

- **url:** route the middleware should apply to for any method, **get or post**, if the url is **null**, the middleware will run at any request.

- **callback:** this is an express middleware callback that takes three parameters **request, response and next**, check **express documentation** for more details.

The file must **default export** an array of middleware objects.

```js
export default [
    {
        ...
    },

    {
        ...
    }
]
```

If no middleware is used **export default** an empty array.

```js
export default []
```

### style.css file

**style.css** is the global style file, an will apply to all page. The project by default use **tailwindcss** for rapid styling.

If needed, external style can also be imported into the style.css file.

```css
@import "./my_custom_style.css"
```

## public folder

The public folder is meant to handle any static assets such as **images, documents, ...**.

## npm commands

- **npm run dev:** to run the server in development mode, by default the site is serving on port **3000** of the localhost.

- **npm run build:** build all the necessary dependancies to run in production.

- **npm run start:** run the site on production.

- **npm run ssg:** generates static site from any static route defined in **page.jsx** with all the necessary dependancies and assets in a folder named **dist** at the root of the project.

- **npm cleanup:** remove any files or directories previously created by **build and ssg command**.


