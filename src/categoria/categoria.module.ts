import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Categoria } from "./entities/categoria.entity";
import { CategoriaController } from "./controllers/categoria.controller";
import { CategoriService } from "./service/categoria.service";

@Module({
    imports: [TypeOrmModule.forFeature([Categoria])],
    providers: [CategoriService],
    controllers: [CategoriaController],
    exports: [CategoriService],
})
export class CategoriaModule {}