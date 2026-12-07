import { Injectable, NotFoundException } from '@nestjs/common';
import { Cat } from './entities/cat.entity.js';
import { CreateCatDto } from './dto/create-cat.dto.js';
import { UpdateCatDto } from './dto/update-cat.dto.js';

@Injectable()
export class CatService {
    private cats: Cat[] = [
        { id: 1, name: 'Juju', age: 1 },
        { id: 2, name: 'Luna', age: 2 },
        { id: 3, name: 'Milo', age: 3 },
        { id: 4, name: 'Oreo', age: 4 },
        { id: 5, name: 'Bella', age: 2 },
        { id: 6, name: 'Simba', age: 5 },
        { id: 7, name: 'Coco', age: 1 },
        { id: 8, name: 'Shadow', age: 6 },
        { id: 9, name: 'Mochi', age: 3 },
        { id: 10, name: 'Pumpkin', age: 7 },
    ];

    private nextId = 11;

    findAll(q?: string) {
        if (!q) return this.cats

        return this.cats.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()))
    }

    findOne(id: number) {
        const cat = this.cats.find((c) => c.id === id)
        if (!cat) throw new NotFoundException(`Cat with id ${id} not found`)
        return cat
    }

    create(body: CreateCatDto) {
        const cat: Cat = { id: this.nextId++, ...body  }
        this.cats.push(cat)
        return cat
    }

    update(id: number, body: UpdateCatDto) {
        const cat = this.findOne(id)
        Object.assign(cat, body)
        return { message: 'Updated successfully', ...cat }
    }

    delete(id: number) {
        const cat = this.findOne(id)
        this.cats = this.cats.filter((c) => c.id !== id)
        return { message: 'Deleted successfully', ...cat }
    }
}
