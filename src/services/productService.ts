import { type CreateProductDto, ProductDto, type UpdateProductDto } from '../dtos/product.js'
import type { Model } from 'mongoose'
import { ProductModel, type IProduct } from '../models/product.model.js'
import { plainToInstance } from 'class-transformer'
import { WebsocketService } from './websocketsService.js';
import { SocketEvents } from '../enums/socketEnum.js';
import { QueryParamsDto, type PaginatedResponse } from '../dtos/queryParams.js';

export class ProductManager {
    private model: Model<IProduct>;

    constructor(model: Model<IProduct>) {
        this.model = model
    }

    async getAll(queryParams: QueryParamsDto): Promise<PaginatedResponse<ProductDto>> {
        try {
            const resultado = await this.model.aggregate<{
              metadata: Array<{
                totalProducts: number
                totalPages: number
                hasPrevPage: boolean
                hasNextPage: boolean
              }>
              data: ProductDto[]
            }>([
                { $match: queryParams.query ? { category: queryParams.query } : {}},
                { $facet: {
                    metadata: [
                        {$count: 'totalProducts'},
                        {$addFields: 
                            { 
                                totalPages: {$ceil: {$divide: ['$totalProducts', queryParams.limit]}},
                                hasPrevPage: {$gt: [queryParams.page, 1]},
                                hasNextPage: {$gt: ['$totalProducts', {$multiply: [queryParams.page, queryParams.limit]}]},
                            }
                        }
                    ],
                    data: [
                        { $skip: (queryParams.page - 1) * queryParams.limit },
                        { $limit: queryParams.limit },
                        { $sort: { price: queryParams.order === 'ASC' ? 1 : -1 } }
                    ]
                }},
                {
                    $addFields: {
                        metadata: {
                            $cond: [
                                { $eq: [{ $size: '$metadata' }, 0] },
                                [{ totalProducts: 0, totalPages: 0, hasPrevPage: false, hasNextPage: false }],
                                '$metadata'
                            ]
                        }
                    }
                }
            ])
    
            if (!resultado[0]) {
                throw new Error('Failed to aggregate products')
            }
            
            const { metadata, data } = resultado[0]
            const productosModel = plainToInstance(ProductDto, data)
            return {
                status: 'success',
                payload: productosModel,
                prevPage: metadata[0]?.hasPrevPage ? queryParams.page - 1 : 1,
                nextPage: metadata[0]?.hasNextPage ? queryParams.page + 1 : metadata[0]!.totalPages,
                page: queryParams.page,
                totalPages: metadata[0]?.totalPages ?? 0,
                hasPrevPage: metadata[0]?.hasPrevPage ?? false,
                hasNextPage: metadata[0]?.hasNextPage ?? false
            }
        } catch(err) {
            return {
                status: 'failed',
                payload: [],
                prevPage: 0,
                nextPage: 0,
                page: 0,
                totalPages: 0,
                hasPrevPage: false,
                hasNextPage: false
            }
        }
    }

    async getOne(pid: string): Promise<ProductDto> {
        const producto = await this.model.findById(pid)
        if (!producto) throw new Error('Product not found')
        return plainToInstance(ProductDto, producto)
    }

    async addProduct(body: CreateProductDto): Promise<ProductDto> {
        const nuevoProductoModel = await this.model.create(body)
        const nuevoProducto = plainToInstance(ProductDto, nuevoProductoModel) 
        WebsocketService.getInstance()?.emitToAll(SocketEvents.PRODUCTO_NUEVO, nuevoProducto)
        return nuevoProducto
    }

    async updateProduct(pid: string, body: UpdateProductDto): Promise<ProductDto> {
        const productoActualizado = await this.model.findByIdAndUpdate(pid, body, {new: true})
        if (!productoActualizado) throw new Error('Product not found')
        return plainToInstance(ProductDto, productoActualizado)
    }

    async deleteProduct(pid: string): Promise<ProductDto> {
        const productoEliminadoModel = await this.model.findByIdAndDelete(pid)
        if (!productoEliminadoModel) throw new Error('Product not found')
        const productoEliminado = plainToInstance(ProductDto, productoEliminadoModel)
        WebsocketService.getInstance()?.emitToAll(SocketEvents.PRODUCTO_ELIMINADO, productoEliminado.id)
        return productoEliminado
    }
}

export const ProductService = new ProductManager(ProductModel)