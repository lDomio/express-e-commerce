import { Expose, Transform } from "class-transformer";
import { IsArray, IsBoolean, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class BaseProductDto {
    @Expose()
    @IsString()
    @IsNotEmpty()
    name!: string;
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

export class ProductDto extends BaseProductDto {
    @Expose()
    @IsString()
    @IsNotEmpty()
    @Transform(({ obj }) => obj._id?.toString())
    id!: string;
}

export class CreateProductDto extends BaseProductDto { }
export class UpdateProductDto implements Partial<BaseProductDto> { }
    
