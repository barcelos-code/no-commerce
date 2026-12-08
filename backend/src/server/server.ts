import express from "express"

export class Server {
    private app = express()
    private port: number

    constructor(port: number = 3001){
        this.port = port
    }

    public start(): void{
        this.app.listen(this.port, ()=>{
            console.log(`listening at => ${this.port} port`)
        })
    }    
}

const server = new Server()
server.start()