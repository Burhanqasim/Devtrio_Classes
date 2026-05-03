import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateTagDto{ 
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    @MinLength(3)
    name: string;

    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    @MaxLength(512)
   
    description? : string;

    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    @MaxLength(1024)
   
    featuredImageUrl? : string
}