import { Type } from "class-transformer";
import { IsIn, IsNumber, IsOptional } from "class-validator";

export class QueryParamsDto {
    @Type(() => Number)
    @IsNumber()
    page: number = 1

    @Type(() => Number)
    @IsNumber()
    limit: number = 1

    @IsIn(['ASC', 'DESC'])
    order: 'ASC' | 'DESC' = 'ASC'

    @IsOptional()
    query?: string
}

export interface PaginatedResponse<T> {
    status?: 'success' | 'failed',
    payload: T[],
    prevPage: number,
    nextPage: number,
    page: number,
    totalPages: number,
    hasPrevPage: boolean,
    hasNextPage: boolean
}