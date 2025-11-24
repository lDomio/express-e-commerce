import { readFile, writeFile } from 'fs/promises'
import { CreateProductDto, ProductDto, UpdateProductDto } from '../dtos/product'
import { randomUUID } from 'crypto'
import path from 'path'

export class ProductManager {
    private path: string = '../products.json'

    constructor(filePath?: string) {
        this.path = path.resolve(__dirname, filePath ?? '../products.json')
    }

    async getAll(): Promise<ProductDto[]> {
        try {
            const productos = await readFile(this.path, {encoding: 'utf-8'})
            if (!productos || productos.trim() === '') {
                return []
            }
            return JSON.parse(productos) as ProductDto[]
        } catch (error) {
            return []
        }
    }

    async getOne(pid: string): Promise<ProductDto> {
        const productos: ProductDto[]  = await this.getAll()
        const producto = productos.find( prod => prod.id == pid)
        if (!producto) throw new Error()
        return producto
    }

    async addProduct(body: CreateProductDto): Promise<ProductDto> {
        const productos: ProductDto[] = await this.getAll()
        const nuevoProducto: ProductDto = {id: randomUUID(), ...body}
        const data = JSON.stringify([...productos, nuevoProducto])
        writeFile(this.path, data, 'utf-8')
        return nuevoProducto
    }

    async updateProduct(pid: string, body: UpdateProductDto): Promise<ProductDto> {
        const productos: ProductDto[] = await this.getAll()
        const indiceProductoActualizar = productos.findIndex( prod => prod.id === pid)
        const producto: ProductDto = await this.getOne(pid)
        const productoActualizado: ProductDto = {...producto, ...body}
        productos[indiceProductoActualizar] = productoActualizado
        writeFile(this.path, JSON.stringify(productos), 'utf-8')
        return productoActualizado
    }

    async deleteProduct(pid: string): Promise<ProductDto> {
        const productos = await this.getAll()
        const updatedProductos = productos.filter(prod => prod.id !== pid)
        const producto = productos.find(prod => prod.id === pid) || {} as ProductDto
        writeFile(this.path, JSON.stringify(updatedProductos), 'utf-8')
        return producto
    }
}