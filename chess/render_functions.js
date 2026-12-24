import { Casa } from "./class.js";
import { Rei } from "./pieces/rei.js";
import { Create_pieces } from "./render_pieces.js";

export function Get_Casa(mundo,linha,coluna){
    let chunk = mundo.find(chk=> chk.coluna === coluna && linha === chk.linha);
    if(chunk){
        return chunk;
    }
}
export function render_Table(mundo, cell,ctx,pieces,player_black,player_blank) {
    for (let linha = 0; linha < 720; linha += cell) {
        for (let coluna = 0; coluna < 720; coluna += cell) {
            let chunk = new Casa(linha, coluna, cell);
            
            // Dividindo por 'cell', 80 vira 1, 160 vira 2, etc.
            const ehClara = ((linha + coluna) / cell) % 2 === 0;
            const cor = ehClara ? "gray" : "green";
            ctx.fillStyle = cor;
            ctx.fillRect(linha,coluna,cell,cell)
            chunk.casa_color = cor;
            mundo.push(chunk);
            Create_pieces(linha,coluna,mundo,pieces,cell,player_black,player_blank);
        }
    }
}

export function Toque_table(canvas,cell,mundo,player_black,player_blank,pieces,ctx,Down_pieces){
    canvas.addEventListener('pointerdown', (event) => {
  
     const rect = canvas.getBoundingClientRect();

  // Calcula as coordenadas (X, Y) relativas ao interior do canvas
     let x = event.clientX - rect.left;
     let y = event.clientY - rect.top;
     x = Math.floor(x/cell)*cell;
     y = Math.floor(y/cell)*cell;
    let chunk = Get_Casa(mundo,x,y);
    let peca_preta_selecionada = player_black.pieceSelected;
    let peca_branca_selecionada = player_blank.pieceSelected;

    //descobre de quem foi o toque. 
    if(chunk.space !== null){
        //condições para jogadas do preto.
        if(player_black.jogando && chunk.space.color === "black" && peca_preta_selecionada === null){
            chunk.space.selected = true;
            console.log(chunk.space);
            player_black.pieceSelected = chunk.space;
        }
        if(player_black.jogando && chunk.space.color === "white" && peca_preta_selecionada !== null){
            let moved = player_black.pieceSelected.move(mundo,chunk,ctx);
            upLoad_position(pieces,ctx,Down_pieces);
            player_black.pieceSelected = null;
            if(!moved)return;
            player_black.jogando = false;
            player_blank.jogando = true;
            console.log("peça branca caiu");
        }
        //condições para jogadas do branco.
        if(player_blank.jogando && chunk.space.color === "white" && peca_branca_selecionada === null){
            console.log(chunk.space);
            chunk.space.selected = true;
            player_blank.pieceSelected = chunk.space;
        }
        if(player_blank.jogando && chunk.space.color === "black" && peca_branca_selecionada !== null){
            let moved = player_blank.pieceSelected.move(mundo,chunk,ctx);
            upLoad_position(pieces,ctx,Down_pieces);
            player_blank.pieceSelected = null;
            if(!moved)return;
            player_blank.jogando = false;
            player_black.jogando = true;
            console.log("peça preta caiu");
        }
    }
    else{
        if(player_black.jogando && peca_preta_selecionada !== null){
            let moved = player_black.pieceSelected.move(mundo,chunk,ctx);
            upLoad_position(pieces,ctx,Down_pieces);
            player_black.pieceSelected = null;
            if(!moved)return;
            player_black.jogando = false;
            player_blank.jogando = true;
        }
        if(player_blank.jogando && peca_branca_selecionada !== null){
            let moved = player_blank.pieceSelected.move(mundo,chunk,ctx);
            upLoad_position(pieces,ctx,Down_pieces);
            player_blank.pieceSelected = null;
            if(!moved)return;
            player_blank.jogando = false;
            player_black.jogando = true;
        }
    }
    
    
});
}

//função que atualiza a renderização e posição das peças no canvas.
export function upLoad_position(pieces,ctx,Down_pieces){
    let vivas = pieces.filter(pic=>!pic.capturado);
    let mortas = pieces.filter(pic=>pic.capturado);
    let Rei_caido =  mortas.find(rei=> rei instanceof Rei);
    if(Rei_caido) Rei_caido.mate = true;
    Down_pieces.push(...mortas);
    pieces.length = 0;
    pieces.push(...vivas);
    pieces.forEach(pic => {
        pic.draw(ctx);
    });
}
//função que inicializa o desenho das imagens para não travar a tela inteira.
export async function carregarImagem(img) {
    if (!img || (img.complete && img.naturalWidth > 0)) return;

    await new Promise((resolve) => {
        img.onload = resolve;
        img.onerror = resolve;
    });
}

export async function iniciarJogo(mundo, CELL, ctx, Pieces, player_black, player_blank, Down_pieces, canvas) {
    render_Table(mundo, CELL, ctx, Pieces, player_black, player_blank);
    Toque_table(canvas, CELL, mundo, player_black, player_blank, Pieces, ctx, Down_pieces);

    for (const peca of Pieces) {
        await carregarImagem(peca.img);
    }

    upLoad_position(Pieces, ctx, Down_pieces);
}