import { Get_Casa } from "../render_functions.js";
export class Bispo{
    constructor(linha,coluna,cell,color){
        this.linha = linha;
        this.coluna = coluna;
        this.cell = cell;
        this.color = color;
        this.selected = false;
        this.casas_validas = [];
        const corSprite = color === "white" ? "branco" : "preto";
        const img = new Image();
        img.src = new URL(`../sprites/bispo-${corSprite}.png`, import.meta.url).href;
        this.img = img;
    }
    move(mundo,casa_destino,ctx){
            if(this.selected){
                this.calcular_arrasto(mundo);
                let my_casa = Get_Casa(mundo, this.linha, this.coluna);
                let casa_escolhida = this.casas_validas.find(casa => casa === casa_destino);
                if(casa_escolhida && casa_escolhida.space === null){
                    my_casa.space = null;
                    this.linha = casa_escolhida.linha;
                    this.coluna = casa_escolhida.coluna;
                    casa_escolhida.space = this;
                    ctx.fillStyle = my_casa.casa_color;
                    ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
                }
                else if(casa_escolhida && casa_escolhida.space !== null && casa_escolhida.space.color !== this.color){
                    my_casa.space = null;
                    ctx.fillStyle = casa_escolhida.casa_color;
                    ctx.fillRect(casa_escolhida.linha,casa_escolhida.coluna,this.cell,this.cell);
                    this.linha = casa_escolhida.linha;
                    this.coluna = casa_escolhida.coluna;
                    casa_escolhida.space.capturado = true;
                    casa_escolhida.space = null;
                    casa_escolhida.space = this;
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
    calcular_arrasto(mundo) {
        this.casas_validas = [];

        // Diagonal superior direita (+, +)
        for (let x = this.linha + this.cell, y = this.coluna + this.cell; x <= 720 && y <= 720; x += this.cell, y += this.cell) {
            let alvo = Get_Casa(mundo, x, y);
            if (!alvo) break;
            this.casas_validas.push(alvo);
            if (alvo.space !== null) break;
        }

        // Diagonal superior esquerda (-, +)
        for (let x = this.linha - this.cell, y = this.coluna + this.cell; x >= 0 && y <= 720; x -= this.cell, y += this.cell) {
            let alvo = Get_Casa(mundo, x, y);
            if (!alvo) break;
            this.casas_validas.push(alvo);
            if (alvo.space !== null) break;
        }

        // Diagonal inferior direita (+, -)
        for (let x = this.linha + this.cell, y = this.coluna - this.cell; x <= 720 && y >= 0; x += this.cell, y -= this.cell) {
            let alvo = Get_Casa(mundo, x, y);
            if (!alvo) break;
            this.casas_validas.push(alvo);
            if (alvo.space !== null) break;
        }

        // Diagonal inferior esquerda (-, -)
        for (let x = this.linha - this.cell, y = this.coluna - this.cell; x >= 0 && y >= 0; x -= this.cell, y -= this.cell) {
            let alvo = Get_Casa(mundo, x, y);
            if (!alvo) break;
            this.casas_validas.push(alvo);
            if (alvo.space !== null) break;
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