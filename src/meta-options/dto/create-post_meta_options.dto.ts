import { ApiProperty } from "@nestjs/swagger";
import { IsJSON, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreatePostMetaOptionDto {
       @ApiProperty({
        type: 'json',
        required: true,
        description: "This Json String is for your post meta options",
        example: '{sidebarenableColumn: true}'
    })
    @IsJSON()
    @IsNotEmpty()
    metaValue: string
}