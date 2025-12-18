import { Expose } from "class-transformer";
import { BaseDto } from "./cart.js";
import { IsArray, IsBoolean, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class ProductDto extends BaseDto {
    @Expose()
    @IsString()
    @IsNotEmpty()
    id!: string;
    @Expose()
    @IsString()
    @IsNotEmpty()
    title!: string;
    @Expose()
    @IsString()
    description!: string;
    @Expose()
    @IsString()
    @IsNotEmpty()
    code!: string;
    @Expose()
    @IsNumber()
    @IsNotEmpty()
    price!: number;
    @Expose()
    @IsBoolean()
    @IsNotEmpty()
    status!: boolean;
    @Expose()
    @IsNumber()
    stock!: number;
    @Expose()
    @IsString()
    @IsNotEmpty()
    category!: string;
    @Expose()
    @IsArray()
    @IsNotEmpty()
    thumbnails!: string[];
}

export type CreateProductDto = Omit<ProductDto, 'id'>
export type UpdateProductDto = Partial<CreateProductDto>
