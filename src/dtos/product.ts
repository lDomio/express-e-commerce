export class ProductDto {
    id!: string;
    title!: string;
    description!: string;
    code!: string;
    price!: number;
    status!: boolean;
    stock!: number;
    category!: string;
    thumbnails!: string[];
}

export type CreateProductDto = Omit<ProductDto, 'id'>
export type UpdateProductDto = Partial<CreateProductDto>
