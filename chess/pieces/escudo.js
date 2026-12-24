import { Get_Casa } from "../render_functions.js";

export class Escudo{
    constructor(linha,coluna,cell,color){
        this.linha = linha;
        this.coluna = coluna;
        this.cell = cell;
        this.color = color;
        this.selected = false;
        this.turno = 0;
        this.casas_validas = [];
        //escolhe o sprite e a cor.
        const corSprite = color === "white" ? "branco" : "preto";
        const img = new Image();
        img.src = new URL(`../sprites/escudo-${corSprite}.png`, import.meta.url).href;
        this.img = img;
    }
    move(mundo,casa_destino,ctx){
        if(this.selected){
            this.calcular_arrasto(mundo);
            let my_casa = Get_Casa(mundo, this.linha, this.coluna);
            let casa_escolhida = this.casas_validas.find(casa => casa === casa_destino);
            //casa valida e vazia.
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
        if(this.turno === 0){
        for(let cima = this.coluna+this.cell; cima <= this.coluna+this.cell*2; cima+=this.cell){
            let alvo = Get_Casa(mundo,this.linha,cima);
            if(!alvo)break;
            this.casas_validas.push(alvo);
            if(alvo.space !== null) break;
        };
        for(let baixo = this.coluna-this.cell; baixo >= this.coluna-this.cell*2; baixo-=this.cell){
            let alvo = Get_Casa(mundo,this.linha,baixo);
            if(!alvo)break;
            this.casas_validas.push(alvo);
            if(alvo.space !== null) break;
        };
        }else{
        for(let esquerda = this.linha-this.cell; esquerda >= this.linha-this.cell*2; esquerda-=this.cell){
            let alvo = Get_Casa(mundo,esquerda,this.coluna);
            if(!alvo)break;
            this.casas_validas.push(alvo);
            if(alvo.space !== null) break;
        };
        for(let direita = this.linha+this.cell; direita <= this.linha+this.cell*2; direita+=this.cell){
            let alvo = Get_Casa(mundo,direita,this.coluna);
            if(!alvo)break;
            this.casas_validas.push(alvo);
            if(alvo.space !== null) break;
        };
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