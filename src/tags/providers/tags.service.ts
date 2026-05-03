import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreateTagDto } from '../dto/create-tags.dto';
import { Tags } from '../tags.entity';

@Injectable()
export class TagsService {
    constructor(
        @InjectRepository(Tags)
        private readonly tagRepository : Repository<Tags>,
    ) {}

  async findmultipletags(ids: number[]){
    return await this.tagRepository.find({
      where : {id: In(ids)}
    })
  }

  async createTag(createTagDto: CreateTagDto) {
    const tag = this.tagRepository.create(createTagDto);
    return await this.tagRepository.save(tag);
  }

  async delete(id: number){
    await this.tagRepository.delete(id)
    return {id, deleted: true};
  }
}
