import { readFile, writeFile } from 'fs/promises'
import { randomUUID } from 'crypto'
import { CartDto, CartProductDto, type CreateCartDto } from '../dtos/cart.js'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export class CartManager {
    private path: string = '../carts.json'

    constructor(filePath?: string) {
        this.path = path.resolve(__dirname, filePath ?? '../carts.json')
    }

    async getAll(): Promise<CartDto[]> {
        try {
            const carritos = await readFile(this.path, {encoding: 'utf-8'})
            if (!carritos || carritos.trim() === '') {
                return []
            }
            return JSON.parse(carritos) as CartDto[]
        } catch(err) {
            return []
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
        await writeFile(this.path, JSON.stringify([...carritos, carrito]))
        return carrito
    }

    async addProductToCart(cid: string, pid: string): Promise<CartDto| null> {
        const carritos: CartDto[] = await this.getAll()
        const carrito = await this.getOne(cid)

        if (!carrito) return null

        const existeProd = carrito.products.find( (product: any) => product.product == pid )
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