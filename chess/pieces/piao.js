import { Get_Casa } from "../render_functions.js";
export class Peao{
    constructor(linha,coluna,cell,color){
        this.linha = linha;
        this.coluna = coluna;
        this.cell = cell;
        this.color = color;
        this.selected = false;
        //escolhe o sprite e a cor.
        const corSprite = color === "white" ? "branco" : "preto";
        const img = new Image();
        img.src = new URL(`../sprites/peao-${corSprite}.png`, import.meta.url).href;
        this.img = img;
    }
    
    move(mundo,casa_destino,ctx){
        if(this.selected){
            const dir = this.color === "white" ? 1 : -1;
            const passo = dir * this.cell;
            const my_casa = Get_Casa(mundo, this.linha, this.coluna);
            const proxima_casa = Get_Casa(mundo, this.linha, this.coluna + passo);
            const casa_diagonalD_captura = Get_Casa(mundo, this.linha + this.cell, this.coluna + passo);
            const casa_diagonalE_captura = Get_Casa(mundo, this.linha - this.cell, this.coluna + passo);
            if(casa_destino === proxima_casa && proxima_casa.space === null){
                my_casa.space = null;
                this.linha = proxima_casa.linha;
                this.coluna = proxima_casa.coluna;
                proxima_casa.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
            }
            else if(casa_destino === casa_diagonalD_captura && casa_diagonalD_captura.space && casa_diagonalD_captura.space.color !== this.color){
                my_casa.space = null;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(casa_diagonalD_captura.linha,casa_diagonalD_captura.coluna,this.cell,this.cell);
                this.linha = this.linha = casa_diagonalD_captura.linha;
                this.coluna = casa_diagonalD_captura.coluna;
                casa_diagonalD_captura.space.capturado = true;
                casa_diagonalD_captura.space = null;
                casa_diagonalD_captura.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
            }
            else if(casa_destino === casa_diagonalE_captura && casa_diagonalE_captura.space && casa_diagonalE_captura.space.color !== this.color){
                my_casa.space = null;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(casa_diagonalE_captura.linha,casa_diagonalE_captura.coluna,this.cell,this.cell);
                this.linha = casa_diagonalE_captura.linha;
                this.coluna = casa_diagonalE_captura.coluna;
                casa_diagonalE_captura.space.capturado = true;
                casa_diagonalE_captura.space = null;
                casa_diagonalE_captura.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
            }
            else{
                alert("movimento inválido");
                this.selected = false;
                return false;
            }
            this.selected = false;
            return true;
            //fim.
        }
    }
    draw(ctx) {

        ctx.imageSmoothingEnabled = false;
        const w = 45;
        const h = 60;
        const offsetX = (this.cell - w) / 2;
        const offsetY = (this.cell - h) / 2;

        ctx.drawImage(this.img, this.linha + offsetX, this.coluna + offsetY, w, h);
    }
}