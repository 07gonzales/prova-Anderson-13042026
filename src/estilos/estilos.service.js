"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstilosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const estilo_entity_1 = require("./estilo.entity");
let EstilosService = class EstilosService {
    estilosRepository;
    constructor(estilosRepository) {
        this.estilosRepository = estilosRepository;
    }
    async create(createEstiloDto) {
        const estilo = this.estilosRepository.create(createEstiloDto);
        return this.estilosRepository.save(estilo);
    }
    async findAll(nome) {
        if (nome) {
            return this.estilosRepository.find({
                where: { nome: (0, typeorm_2.Like)(`%${nome}%`) },
                relations: ['filmes'],
            });
        }
        return this.estilosRepository.find({
            relations: ['filmes'],
        });
    }
    async findOne(id) {
        const estilo = await this.estilosRepository.findOne({
            where: { id },
            relations: ['filmes'],
        });
        if (!estilo) {
            throw new common_1.NotFoundException(`Estilo com ID ${id} não encontrado`);
        }
        return estilo;
    }
    async update(id, updateEstiloDto) {
        await this.findOne(id);
        await this.estilosRepository.update(id, updateEstiloDto);
        return this.findOne(id);
    }
    async remove(id) {
        const estilo = await this.findOne(id);
        await this.estilosRepository.remove(estilo);
    }
};
exports.EstilosService = EstilosService;
exports.EstilosService = EstilosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(estilo_entity_1.Estilo)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EstilosService);
//# sourceMappingURL=estilos.service.js.map