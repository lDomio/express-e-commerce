export class CartDto {
    id!: string;
    products!: CartProductDto[];
}

export type CreateCartDto = Omit<CartDto, 'id'>

export class CartProductDto {
    product!: string;
    quantity?: number; 
}