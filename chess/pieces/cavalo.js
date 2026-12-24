import { Get_Casa } from "../render_functions.js";

export class Cavalo{
    constructor(linha,coluna,cell,color){
        this.linha = linha;
        this.coluna = coluna;
        this.cell = cell;
        this.color = color;
        this.selected = false;
        this.casas_validas = [];
        const corSprite = color === "white" ? "branco" : "preto";
        const img = new Image();
        img.src = new URL(`../sprites/cavalo-${corSprite}.png`, import.meta.url).href;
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
    calcular_arrasto(mundo){
        this.casas_validas = [];
        let L_superior_esquerdo = Get_Casa(mundo,this.linha-this.cell,this.coluna+this.cell*2);
        let L_superior_direita = Get_Casa(mundo,this.linha+this.cell,this.coluna+this.cell*2);
        let L_inferior_esquerdo = Get_Casa(mundo,this.linha-this.cell,this.coluna-this.cell*2);
        let L_inferior_direito = Get_Casa(mundo,this.linha+this.cell,this.coluna-this.cell*2);
        let L_superior_lateral_esquerdo = Get_Casa(mundo,this.linha-this.cell*2,this.coluna+this.cell);
        let L_superior_lateral_direito = Get_Casa(mundo,this.linha+this.cell*2,this.coluna+this.cell);
        let L_inferior_lateral_esquerdo = Get_Casa(mundo,this.linha-this.cell*2,this.coluna-this.cell);
        let L_inferior_lateral_direito = Get_Casa(mundo,this.linha+this.cell*2,this.coluna-this.cell);

        this.casas_validas.push(L_inferior_direito);
        this.casas_validas.push(L_inferior_esquerdo);
        this.casas_validas.push(L_superior_direita);
        this.casas_validas.push(L_superior_esquerdo);
        this.casas_validas.push(L_superior_lateral_esquerdo);
        this.casas_validas.push(L_superior_lateral_direito);
        this.casas_validas.push(L_inferior_lateral_esquerdo);
        this.casas_validas.push(L_inferior_lateral_direito);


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