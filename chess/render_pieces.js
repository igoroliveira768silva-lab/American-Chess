import { Bispo } from "./pieces/bispo.js";
import { Cavalo } from "./pieces/cavalo.js";
import { Coringa } from "./pieces/coringa.js";
import { Corsario } from "./pieces/corsario.js";
import { Escudo } from "./pieces/escudo.js";
import { Lanceiro } from "./pieces/lanceiro.js";
import { Peao } from "./pieces/piao.js";
import { Rainha } from "./pieces/rainha.js";
import { Rei } from "./pieces/rei.js";
import { Torre } from "./pieces/torre.js";
import { Get_Casa } from "./render_functions.js";

export function Create_pieces(linha,coluna,mundo, pieces,cell,player_black,player_blank){
    let indiceX = linha/cell;
    let indiceY = coluna/cell;
    //criação da coluna 3
    if(indiceY === 2 || indiceY === 6){
        let chunk = Get_Casa(mundo,linha,coluna);
        if(indiceY === 6){
            let peao = new Peao(linha,coluna,cell,"black")
            player_black.pieces.push(peao);
            pieces.push(peao);
            chunk.space = peao;
            
        }
        else{
            let peao = new Peao(linha,coluna,cell,"white")
            player_blank.pieces.push(peao);
            pieces.push(peao);
            chunk.space = peao;
           
        }
    }
    //criação da coluna 2
    if(indiceY === 1 || indiceY === 7){
        let chunk = Get_Casa(mundo,linha,coluna);
        if(indiceY === 7){
            //cria as lanças.
            if(indiceX %2 === 0 && indiceX !== 4){
                let lanceiro = new Lanceiro(linha,coluna,cell,"black");
                lanceiro.color = "black";
                player_black.pieces.push(lanceiro);
                pieces.push(lanceiro);
                chunk.space = lanceiro;
            }
            //cria os escudos.
            if(indiceX %2 !== 0 && indiceX !== 4){
                let escudo = new Escudo(linha,coluna,cell,"black")
                escudo.color = "black";
                player_black.pieces.push(escudo);
                pieces.push(escudo);
                chunk.space = escudo;
            }
            //cria o corsário.
            if(indiceX === 4){
                let corsario = new Corsario(linha,coluna,cell);
                corsario.color = "black";
                player_black.pieces.push(corsario);
                pieces.push(corsario);
                chunk.space = corsario;
            }
        }
        else{
            if(indiceX %2 === 0 && indiceX !== 4){
                let lanceiro = new Lanceiro(linha,coluna,cell,"white");
                lanceiro.color = "white";
                player_blank.pieces.push(lanceiro);
                pieces.push(lanceiro);
                chunk.space = lanceiro;
            }
            if(indiceX %2 !== 0 && indiceX !== 4){
                let escudo = new Escudo(linha,coluna,cell,"white");
                escudo.color = "white";
                player_blank.pieces.push(escudo);
                pieces.push(escudo);
                chunk.space = escudo;
            }
            //cria o corsário.
            if(indiceX === 4){
                let corsario = new Corsario(linha,coluna,cell,"white");
                corsario.color = "white";
                player_blank.pieces.push(corsario);
                pieces.push(corsario);
                chunk.space = corsario;
            }
        }
    }
    //coluna número 1 os mais mais kkkk.
    if(indiceY === 0 || indiceY === 8){
        let chunk = Get_Casa(mundo,linha,coluna);
        if(indiceY === 8){
            if(indiceX === 0 || indiceX === 8){
                let torre = new Torre(linha,coluna,cell,"black");
                player_black.pieces.push(torre);
                pieces.push(torre);
                chunk.space = torre;
            }
            if(indiceX === 3 || indiceX === 6){
                let bispo = new Bispo(linha,coluna,cell,"black");
                player_black.pieces.push(bispo);
                pieces.push(bispo);
                chunk.space = bispo;
            }
            if(indiceX === 1 || indiceX === 7){
                let cavalo = new Cavalo(linha,coluna,cell,"black");
                player_black.pieces.push(cavalo);
                pieces.push(cavalo);
                chunk.space = cavalo;
            }
            if(indiceX === 5){
                let rainha = new Rainha(linha,coluna,cell,"black");
                player_black.pieces.push(rainha);
                pieces.push(rainha);
                chunk.space = rainha;
            }
            if(indiceX === 4){
                let rei = new Rei(linha,coluna,cell,"black");
                player_black.pieces.push(rei);
                pieces.push(rei);
                chunk.space = rei;
            }
            if(indiceX === 2){
                let coringa = new Coringa(linha,coluna,cell,"black");
                player_black.pieces.push(coringa);
                pieces.push(coringa);
                chunk.space = coringa;
            }
        }
        else{
            if(indiceX === 0 || indiceX === 8){
                let torre = new Torre(linha,coluna,cell,"white");
                player_blank.pieces.push(torre);
                pieces.push(torre);
                chunk.space = torre;
            }
            if(indiceX === 3 || indiceX === 6){
                let bispo = new Bispo(linha,coluna,cell,"white");
                player_blank.pieces.push(bispo);
                pieces.push(bispo);
                chunk.space = bispo;
            }
            if(indiceX === 1 || indiceX === 7){
                let cavalo = new Cavalo(linha,coluna,cell,"white");
                player_blank.pieces.push(cavalo);
                pieces.push(cavalo);
                chunk.space = cavalo;
            }
            if(indiceX === 5){
                let rainha = new Rainha(linha,coluna,cell,"white");
                player_blank.pieces.push(rainha);
                pieces.push(rainha);
                chunk.space = rainha;
            }
            if(indiceX === 4){
                let rei = new Rei(linha,coluna,cell,"white");
                player_blank.pieces.push(rei);
                pieces.push(rei);
                chunk.space = rei;
            }
            if(indiceX === 2){
                let coringa = new Coringa(linha,coluna,cell,"white");
                player_blank.pieces.push(coringa);
                pieces.push(coringa);
                chunk.space = coringa;
            }
        }

    }
}