import { Body, Controller, Post } from '@nestjs/common';
import { MetaOptionsService } from './providers/meta-options.service';
import { CreatePostMetaOptionDto } from './dto/create-post_meta_options.dto';
import { ApiTags } from '@nestjs/swagger';

@Controller('meta-options')
@ApiTags("Meta-Options")
export class MetaOptionsController {
    constructor(private readonly metaOptionService: MetaOptionsService) {}
    @Post()
    create(@Body() createPostMetaOption: CreatePostMetaOptionDto) {
        return this.metaOptionService.createMetaOption(createPostMetaOption);
    }
}
