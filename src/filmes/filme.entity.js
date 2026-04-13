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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Filme = void 0;
const typeorm_1 = require("typeorm");
const estilo_entity_1 = require("../estilos/estilo.entity");
let Filme = class Filme {
    id;
    estilo_id;
    nome;
    ano;
    duracao;
    foto;
    sinopse;
    video;
    estilo;
};
exports.Filme = Filme;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('increment'),
    __metadata("design:type", Number)
], Filme.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Number)
], Filme.prototype, "estilo_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'char', length: 30, nullable: false }),
    __metadata("design:type", String)
], Filme.prototype, "nome", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'char', length: 4, nullable: false }),
    __metadata("design:type", String)
], Filme.prototype, "ano", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'char', length: 3, nullable: false }),
    __metadata("design:type", String)
], Filme.prototype, "duracao", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'char', length: 45, nullable: false }),
    __metadata("design:type", String)
], Filme.prototype, "foto", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'longtext', nullable: true }),
    __metadata("design:type", String)
], Filme.prototype, "sinopse", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'char', length: 45, nullable: true }),
    __metadata("design:type", String)
], Filme.prototype, "video", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => estilo_entity_1.Estilo, (estilo) => estilo.filmes, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'estilo_id' }),
    __metadata("design:type", estilo_entity_1.Estilo)
], Filme.prototype, "estilo", void 0);
exports.Filme = Filme = __decorate([
    (0, typeorm_1.Entity)('filmes')
], Filme);
//# sourceMappingURL=filme.entity.js.map