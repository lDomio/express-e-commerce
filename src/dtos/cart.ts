import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { Expose, plainToInstance, type ClassConstructor } from 'class-transformer';

export abstract class BaseDto {
    static transform<T>(this: ClassConstructor<T>, data: any): T {
        return plainToInstance(this, data, {
            excludeExtraneousValues: true,
            exposeDefaultValues: true
        })
    }
}
export class CartDto extends BaseDto {
    @Expose()
    @IsString()
    @IsNotEmpty()
    id!: string;
    
    @Expose()
    @IsString()
    products!: CartProductDto[];
}

export type CreateCartDto = Omit<CartDto, 'id'>

export class CartProductDto extends BaseDto {
    product!: string;
    quantity?: number; 
}