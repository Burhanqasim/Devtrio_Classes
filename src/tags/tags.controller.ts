import { Body, Controller, Delete, ParseIntPipe, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TagsService } from './providers/tags.service';
import { CreateTagDto } from './dto/create-tags.dto';

@Controller('tags')
@ApiTags('Tags')
export class TagsController {
    constructor(private readonly tagService: TagsService){}
    @Post()
    create(@Body() createTagDto : CreateTagDto ){
        return this.tagService.createTag(createTagDto);
    }

    @Delete()
    delete(@Query('id', ParseIntPipe) id: number){
        this.tagService.delete(id);
    }
}
