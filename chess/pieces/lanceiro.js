import { Get_Casa } from "../render_functions.js";

export class Lanceiro{
    constructor(linha,coluna,cell,color){
        this.linha = linha;
        this.coluna = coluna;
        this.cell = cell;
        this.color = color;
        this.selected = false;
        //escolhe o sprite e a cor.
        const corSprite = color === "white" ? "branco" : "preto";
        const img = new Image();
        img.src = new URL(`../sprites/lanceiro-${corSprite}.png`, import.meta.url).href;
        this.img = img;
    }
    move(mundo,casa_destino,ctx){
        if(this.selected === true){
        const my_casa = Get_Casa(mundo, this.linha, this.coluna);
        const casa_diagonalD_superior = Get_Casa(mundo, this.linha + this.cell*2, this.coluna + this.cell*2);
        const casa_diagonalE_superior = Get_Casa(mundo, this.linha - this.cell*2, this.coluna + this.cell*2);
        const casa_diagonalE_inferior = Get_Casa(mundo, this.linha - this.cell*2, this.coluna - this.cell*2);
        const casa_diagonalD_inferior = Get_Casa(mundo, this.linha + this.cell*2, this.coluna - this.cell*2);
        //lances para a casa diagonal direita inferior.
        if(casa_destino === casa_diagonalD_inferior && casa_diagonalD_inferior.space === null){
                my_casa.space = null;
                this.linha = casa_diagonalD_inferior.linha;
                this.coluna = casa_diagonalD_inferior.coluna;
                casa_diagonalD_inferior.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
        }
        else if(casa_destino === casa_diagonalD_inferior && casa_diagonalD_inferior.space !== null  && casa_diagonalD_inferior.space.color !== this.color){
                 my_casa.space = null;
                ctx.fillStyle = casa_diagonalD_inferior.casa_color;
                ctx.fillRect(casa_diagonalD_inferior.linha,casa_diagonalD_inferior.coluna,this.cell,this.cell);
                this.linha = this.linha = casa_diagonalD_inferior.linha;
                this.coluna = casa_diagonalD_inferior.coluna;
                casa_diagonalD_inferior.space.capturado = true;
                casa_diagonalD_inferior.space = null;
                casa_diagonalD_inferior.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
        }
        //lances na casa diagonal direita superior.
        else if(casa_destino === casa_diagonalD_superior && casa_diagonalD_superior.space === null){
                my_casa.space = null;
                this.linha = casa_diagonalD_superior.linha;
                this.coluna = casa_diagonalD_superior.coluna;
                casa_diagonalD_superior.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
        }
        else if(casa_destino === casa_diagonalD_superior && casa_diagonalD_superior.space !== null && casa_diagonalD_superior.space.color !== this.color){
                 my_casa.space = null;
                ctx.fillStyle = casa_diagonalD_superior.casa_color;
                ctx.fillRect(casa_diagonalD_superior.linha,casa_diagonalD_superior.coluna,this.cell,this.cell);
                this.linha = this.linha = casa_diagonalD_superior.linha;
                this.coluna = casa_diagonalD_superior.coluna;
                casa_diagonalD_superior.space.capturado = true;
                casa_diagonalD_superior.space = null;
                casa_diagonalD_superior.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
        }
        //lances para as casas diagonais esquerdas inferiores.
        else if(casa_destino === casa_diagonalE_inferior && casa_diagonalE_inferior.space === null){
                my_casa.space = null;
                this.linha = casa_diagonalE_inferior.linha;
                this.coluna = casa_diagonalE_inferior.coluna;
                casa_diagonalE_inferior.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
        }
        else if(casa_destino === casa_diagonalE_inferior && casa_diagonalE_inferior.space !== null && casa_diagonalE_inferior.space.color !== this.color){
                 my_casa.space = null;
                ctx.fillStyle = casa_diagonalE_inferior.casa_color;
                ctx.fillRect(casa_diagonalE_inferior.linha,casa_diagonalE_inferior.coluna,this.cell,this.cell);
                this.linha = this.linha = casa_diagonalE_inferior.linha;
                this.coluna = casa_diagonalE_inferior.coluna;
                casa_diagonalE_inferior.space.capturado = true;
                casa_diagonalE_inferior.space = null;
                casa_diagonalE_inferior.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
        }
        //lances para as casas diagonais esquerdas superiores.
        else if(casa_destino === casa_diagonalE_superior && casa_diagonalE_superior.space === null){
                my_casa.space = null;
                this.linha = casa_diagonalE_superior.linha;
                this.coluna = casa_diagonalE_superior.coluna;
                casa_diagonalE_superior.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
        }
        else if(casa_destino === casa_diagonalE_superior && casa_diagonalE_superior.space !== null && casa_diagonalE_superior.space.color !== this.color){
                 my_casa.space = null;
                ctx.fillStyle = casa_diagonalE_superior.casa_color;
                ctx.fillRect(casa_diagonalE_superior.linha,casa_diagonalE_superior.coluna,this.cell,this.cell);
                this.linha = this.linha = casa_diagonalE_superior.linha;
                this.coluna = casa_diagonalE_superior.coluna;
                casa_diagonalE_superior.space.capturado = true;
                casa_diagonalE_superior.space = null;
                casa_diagonalE_superior.space = this;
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