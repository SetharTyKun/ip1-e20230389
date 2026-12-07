import { IsInt, IsOptional, IsString } from "class-validator"

export class UpdateCatDto {

    @IsString()
    @IsOptional()
    name?: string

    @IsInt()
    @IsOptional()
    age?: number
}