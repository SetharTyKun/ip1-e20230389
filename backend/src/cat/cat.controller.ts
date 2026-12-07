import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { CatService } from './cat.service.js';
import { CreateCatDto } from './dto/create-cat.dto.js';
import { UpdateCatDto } from './dto/update-cat.dto.js';

@Controller('/api/cats')
export class CatController {
  constructor(private readonly catService: CatService) {}

  @Get()
  findAll(@Query('q') q?: string) {
    return this.catService.findAll(q)
  }
  
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.catService.findOne(id)
  }

  @Post()
  create(@Body() body: CreateCatDto) {
    return this.catService.create(body)
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: UpdateCatDto) {
    return this.catService.update(id, body)
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.catService.delete(id)
  }
}