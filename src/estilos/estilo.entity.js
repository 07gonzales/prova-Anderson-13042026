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
exports.Estilo = void 0;
const typeorm_1 = require("typeorm");
const filme_entity_1 = require("../filmes/filme.entity");
let Estilo = class Estilo {
    id;
    nome;
    filmes;
};
exports.Estilo = Estilo;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('increment'),
    __metadata("design:type", Number)
], Estilo.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'char', length: 15, nullable: false }),
    __metadata("design:type", String)
], Estilo.prototype, "nome", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => filme_entity_1.Filme, (filme) => filme.estilo, { cascade: true }),
    __metadata("design:type", Array)
], Estilo.prototype, "filmes", void 0);
exports.Estilo = Estilo = __decorate([
    (0, typeorm_1.Entity)('estilos')
], Estilo);
//# sourceMappingURL=estilo.entity.js.map