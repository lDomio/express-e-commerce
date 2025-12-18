import { Server as SocketIOServer, Socket } from 'socket.io'
import { Server as HttpServer } from 'http';

interface WebSocketService {
    emitToClient<T>(clientId: string, evento: string, data: T): void
    emitToAll<T>(event: string, data: T): void 
}

export class WebsocketService implements WebSocketService {
        
    // referencia a sí misma.
    private static notificador: WebsocketService
    private io!: SocketIOServer;
    private constructor() {}

    public static getInstance() {
        if (!WebsocketService.notificador) {
            WebsocketService.notificador = new WebsocketService()
        }
        return WebsocketService.notificador   
    }

    public get getIo() {
        if (!this.io) throw new Error('No se encontró una instancia de IO')
        return this.io
    }

    initialize(httpServer: HttpServer) {
        if (this.io) {
            console.warn('ya existe uno creado') 
            return
        }
        this.io = 
            new SocketIOServer(httpServer, {
                cors: {origin: "*", methods: ['GET', 'POST']}
            }
        )

        this.setUpEventosDefault();
    }

    emitToClient<T>(clientId: string, event: string, data: T): void {
        this.getIo.to(clientId).emit(event, data)
    }

    emitToAll<T>(event: string, data: T): void {
        this.getIo.emit(event, data)
    }

    emitToRoom<T>(room: string, event: string, data: T): void {
        this.getIo.to(room).emit(event, data)
    }

    private setUpEventosDefault(): void {
        const io = this.getIo
        io.on('connection', (socket: Socket) => {
            console.log('Cliente conectado: ', socket.id)

            // Para implementar más adelante, rooms
            const userId = socket.handshake.query.userId 
            if (userId) socket.join(`user_${userId}`)
            
            socket.on('disconnect', () => {
                console.log('Cliente desconectado: ', socket.id )
            })
        })

    }
}