import { IntersectionType } from "@nestjs/swagger"
import { IsDate, IsOptional } from "class-validator"
import { PaginationQueryDto } from "src/common/pagination/dto/pagination-query.dto"


class GetPostBaseDto {
    @IsOptional()
    @IsDate()
    startDate: Date
    @IsOptional()
    @IsDate()
    endDate: Date
}

export class GetPostDto extends IntersectionType(
    GetPostBaseDto,
    PaginationQueryDto,
) {}