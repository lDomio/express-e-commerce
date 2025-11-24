import { readFile, writeFile } from 'fs/promises'
import { randomUUID } from 'crypto'
import { CartDto, CartProductDto, CreateCartDto } from '../dtos/cart'

export class CartManager {
    private path: string = '../carts.json'

    async getAll(): Promise<CartDto[]> {
        try {
            const carritos = await readFile(this.path, {encoding: 'utf-8'})
            return JSON.parse(carritos) as CartDto[]
        } catch(err: any) {
            if (err?.code === 'ENOENT') return []
            throw err
        }
    }

    async getOne(cid: string): Promise<CartDto | undefined> {
        const carritos: CartDto[]  = await this.getAll()
        return carritos.find( carr => String(carr.id) == String(cid))
    }

    async getProductsByCartId(cid: string): Promise<CartProductDto[]> {
        const carritoBuscado = await this.getOne(cid)
        return carritoBuscado?.products ?? []
    }

    async createCart(body: CreateCartDto): Promise<CartDto> {
        const carritos: CartDto[] = await this.getAll()
        const carrito: CartDto = {id: randomUUID() , products: body.products ?? []}
        writeFile(this.path, JSON.stringify([...carritos, carrito]))
        return carrito
    }

    async addProductToCart(cid: string, pid: string): Promise<CartDto| null> {
        const carritos: CartDto[] = await this.getAll()
        const carrito = await this.getOne(cid)

        if (!carrito) return null

        const existeProd = carrito.products.find( product => product.product == pid )
        if (existeProd) existeProd.quantity = (existeProd.quantity ?? 0) + 1 
        else {
            const prod: CartProductDto = { product: pid, quantity: 1 }
            carrito.products.push(prod)
        }

        const listadoActualizado = carritos.map( carr => carr.id == carrito.id ? carrito : carr )
        await writeFile(this.path, JSON.stringify(listadoActualizado))
        return carrito
    }
}