import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MetaOptions } from '../meta-options.entity';
import { Repository } from 'typeorm';
import { CreatePostMetaOptionDto } from '../dto/create-post_meta_options.dto';

@Injectable()
export class MetaOptionsService {
    constructor(
        @InjectRepository(MetaOptions)
        // Database Repository
        private metaOptionRepository : Repository<MetaOptions>,
    ){}

    async createMetaOption(metaOptionDto: CreatePostMetaOptionDto) : Promise<MetaOptions> {
        let metaOption = this.metaOptionRepository.create(metaOptionDto);
        return await this.metaOptionRepository.save(metaOption);
       
    }
}
