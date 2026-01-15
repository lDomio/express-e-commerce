import { IsString, IsNotEmpty, IsArray, IsNumber, IsOptional } from 'class-validator';
import { Expose, Transform, Type } from 'class-transformer';

class BaseCartDto {
    @Expose()
    @IsArray()
    @Type(() => CartProductDto)
    products: CartProductDto[] = [];
}

export class CartDto extends BaseCartDto {
    @Expose()
    @IsString()
    @IsNotEmpty()
    @Transform(({ obj }) => obj._id?.toString())
    id!: string;
}

export class CreateCartDto extends BaseCartDto {}

export class CartProductDto {
    @Expose()
    @IsString()
    @IsNotEmpty()
    productId!: string;

    @Expose()
    @IsNumber()
    @IsOptional()
    quantity?: number;
}