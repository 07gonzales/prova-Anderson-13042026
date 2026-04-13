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
exports.CreateFilmeDto = void 0;
const class_validator_1 = require("class-validator");
class CreateFilmeDto {
    estilo_id;
    nome;
    ano;
    duracao;
    foto;
    sinopse;
    video;
}
exports.CreateFilmeDto = CreateFilmeDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'O estilo_id deve ser um número' }),
    __metadata("design:type", Number)
], CreateFilmeDto.prototype, "estilo_id", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome do filme é obrigatório' }),
    (0, class_validator_1.IsString)({ message: 'O nome deve ser uma string' }),
    (0, class_validator_1.Length)(1, 30, {
        message: 'O nome do filme deve ter entre 1 e 30 caracteres',
    }),
    __metadata("design:type", String)
], CreateFilmeDto.prototype, "nome", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'O ano é obrigatório' }),
    (0, class_validator_1.IsString)({ message: 'O ano deve ser uma string' }),
    (0, class_validator_1.Length)(4, 4, { message: 'O ano deve ter 4 caracteres' }),
    __metadata("design:type", String)
], CreateFilmeDto.prototype, "ano", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'A duração é obrigatória' }),
    (0, class_validator_1.IsString)({ message: 'A duração deve ser uma string' }),
    (0, class_validator_1.Length)(1, 3, {
        message: 'A duração deve ter entre 1 e 3 caracteres',
    }),
    __metadata("design:type", String)
], CreateFilmeDto.prototype, "duracao", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'A foto é obrigatória' }),
    (0, class_validator_1.IsString)({ message: 'A foto deve ser uma string' }),
    (0, class_validator_1.Length)(1, 45, {
        message: 'O caminho da foto deve ter entre 1 e 45 caracteres',
    }),
    __metadata("design:type", String)
], CreateFilmeDto.prototype, "foto", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'A sinopse deve ser uma string' }),
    __metadata("design:type", String)
], CreateFilmeDto.prototype, "sinopse", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'O video deve ser uma string' }),
    (0, class_validator_1.Length)(0, 45, {
        message: 'O caminho do video deve ter no máximo 45 caracteres',
    }),
    __metadata("design:type", String)
], CreateFilmeDto.prototype, "video", void 0);
//# sourceMappingURL=create-filme.dto.js.map