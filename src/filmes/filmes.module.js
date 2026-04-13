"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilmesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const filmes_service_1 = require("./filmes.service");
const filmes_controller_1 = require("./filmes.controller");
const filme_entity_1 = require("./filme.entity");
let FilmesModule = class FilmesModule {
};
exports.FilmesModule = FilmesModule;
exports.FilmesModule = FilmesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([filme_entity_1.Filme])],
        controllers: [filmes_controller_1.FilmesController],
        providers: [filmes_service_1.FilmesService],
    })
], FilmesModule);
//# sourceMappingURL=filmes.module.js.map