import { spawn, exec } from "child_process"

const processToRun = [
    {
        name: "server",
        cmd: "tsx",
        args: ["--watch", "./prj/server.js"]
    },
    {
        name: "jsBundle",
        cmd: "npx",
        args: ["esbuild", "./prj/main.jsx",  "--bundle",  "--outfile=./public/main.js",  "--watch"]
    },
    {
        name: "cssBundle",
        cmd: "npx",
        args: ["@tailwindcss/cli", "-i", "./prj/style.css", "-o", "./public/style.css", "--watch"]
    }
]

const activeProcess = []

function cleanupAndExit(){
    activeProcess.forEach(p => {
        if(p && p.pid){
            if(process.platform == "win32"){
                exec(`taskkill /PID ${p.pid} /T /F`)
            }
            else{
                p.kill("SIGTERM")
            }
        }
    })
    process.exit(0)
}

process.on("SIGINT", cleanupAndExit)

process.on("SIGTERM", cleanupAndExit)

processToRun.forEach( p => {
    const currentProcess = spawn(p.cmd, p.args, { shell: true })
    activeProcess.push(currentProcess)
    currentProcess.stdout.on("data", (data) => {
        process.stdout.write(`[ ${p.name} ] - ${data}`)
    })
    currentProcess.stderr.on("data", (data) => {
        process.stderr.write(`[ ${p.name} ] - ${data}`)
    })
})


