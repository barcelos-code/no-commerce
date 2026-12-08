import {Server} from "./server/server"


class Main {
    public static run(): void{
        const server = new Server()
        server.start()
    }    
}

Main.run()