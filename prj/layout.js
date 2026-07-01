export default function layout({ title, description, data, root }){

    return`
        <html>
            <head>
                <meta name="description" content=${description}/>
                <title>${title}</title>
                <link rel="stylesheet" href="/style.css"/>
            </head>
            <body>
                <div id="root">${root}</div>
                ${data ? `<script>const data = ${data}</script>` : ""}
                <script src="/main.js"></script>
            </body>
        </html>
    `
}

