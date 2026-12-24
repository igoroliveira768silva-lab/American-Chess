import { Get_Casa } from "../render_functions.js";

export class Corsario{
    constructor(linha,coluna,cell,color){
        this.linha = linha;
        this.coluna = coluna;
        this.cell = cell;
        this.color = color;
        this.selected = false;
        this.turno = 0;
        this.casas_validas = [];
        const corSprite = color === "white" ? "branco" : "preto";
        const img = new Image();
        img.src = new URL(`../sprites/corsario-${corSprite}.png`, import.meta.url).href;
        this.img = img;
    }
    move(mundo,casa_destino,ctx){
        if(this.selected){
            this.calcular_arrasto(mundo);
            let my_casa = Get_Casa(mundo, this.linha, this.coluna);
            let casa_escolhida = this.casas_validas.find(casa=> casa === casa_destino);
            let direita = this.casas_validas.find(casa=> casa.linha === casa_escolhida.linha+this.cell && casa_escolhida.coluna === casa.coluna);
            let esquerda = this.casas_validas.find(casa=> casa.linha === casa_escolhida.linha-this.cell && casa_escolhida.coluna === casa.coluna);
            
            if(casa_escolhida && casa_escolhida.space === null){
                my_casa.space = null;
                this.linha = casa_escolhida.linha;
                this.coluna = casa_escolhida.coluna;
                casa_escolhida.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
            }
            else if(casa_escolhida && casa_escolhida.space !== null && direita?.space === null && this.turno === 0){
                my_casa.space = null;
                ctx.fillStyle = casa_escolhida.casa_color;
                ctx.fillRect(casa_escolhida.linha,casa_escolhida.coluna,this.cell,this.cell);
                this.linha = casa_escolhida.linha;
                this.coluna = casa_escolhida.coluna;
                casa_escolhida.space.linha = direita.linha;
                direita.space = casa_escolhida.space;
                casa_escolhida.space = null;
                casa_escolhida.space = this;
                ctx.fillStyle = my_casa.casa_color;
                ctx.fillRect(my_casa.linha,my_casa.coluna,this.cell,this.cell);
            }
            else if(casa_escolhida && casa_escolhida.space !== null && esquerda?.space === null && this.turno === 1){
                my_casa.space = null;
                ctx.fillStyle = casa_escolhida.casa_color;
                ctx.fillRect(casa_escolhida.linha,casa_escolhida.coluna,this.cell,this.cell);
                this.linha = casa_escolhida.linha;
                this.coluna = casa_escolhida.coluna;
                casa_escolhida.space.linha = esquerda.linha;
                esquerda.space = casa_escolhida.space;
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
            //troca os turnos em função do turno atual como um interruptor.
            if(this.turno === 0){
                this.turno++;
            }
            else{
                this.turno--;
            }
            this.selected = false;
            return true;
        }
    }
    calcular_arrasto(mundo){
        this.casas_validas = [];
        let diagonal_up_D = {linha:this.linha+this.cell*2,coluna:this.coluna+this.cell*2}
        let diagonal_down_E = {linha:this.linha-this.cell*2,coluna:this.coluna-this.cell*2}
        for(let x = diagonal_up_D.linha; x >= diagonal_down_E.linha; x-=this.cell){
            for(let y = diagonal_up_D.coluna; y >= diagonal_down_E.coluna; y-=this.cell){
                let alvo = Get_Casa(mundo,x,y);
                if(!alvo || alvo.space?.color === this.color || (this.linha === x && this.coluna === y)) continue;
                this.casas_validas.push(alvo);
            }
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