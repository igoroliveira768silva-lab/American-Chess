import { iniciarJogo, render_Table, Toque_table, upLoad_position } from "./render_functions.js";
//elementos html.
const blank_zone = document.getElementById("blank-zone");
const blank_player = document.getElementById("blank-player");
const time_blank = document.getElementById("time-blank");
const black_zone = document.getElementById("black-zone");
const black_player = document.getElementById("black-player");
const black_time = document.getElementById("time-black");
const Play_alony_bt = document.getElementById("init-game");
let sala_config = document.getElementById("confg");
//coisas do canvas.
const sala_canva = document.getElementById("canva-room");
const canvas = document.createElement("canvas");
let ctx = canvas.getContext("2d");
canvas.width = 720;
canvas.height = 720;
const CELL = 80;
sala_canva.appendChild(canvas);
let Down_pieces = [];
let Pieces = [];
let player_black = {
    color:"black",
    pieces:[],
    jogando:false,
    pieceSelected:null,
    time:0,
    winner:false
}
let player_blank = {
    color:"white",
    pieces:[],
    jogando:true,
    pieceSelected:null,
    time:0,
    winner:false
}
const mundo = [];

iniciarJogo(mundo,CELL,ctx,Pieces,player_black,player_blank,Down_pieces,canvas);

//evento que inicia o jogo.
// Ajuste os dois players para 10 minutos em ms: time: 600000
player_black.time = 600000;
player_blank.time = 600000;

let gameInterval = null;
let jogoEncerrado = false;

function formatarTempo(ms) {
    const totalSegundos = Math.max(0, Math.ceil(ms / 1000));
    const minutos = Math.floor(totalSegundos / 60);
    const segundos = totalSegundos % 60;
    return `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;
}
function resetarPartida() {
    clearInterval(gameInterval);
    gameInterval = null;
    jogoEncerrado = false;

    Down_pieces.length = 0;
    Pieces.length = 0;
    mundo.length = 0;

    player_blank.pieces = [];
    player_black.pieces = [];
    player_blank.pieceSelected = null;
    player_black.pieceSelected = null;
    player_blank.jogando = true;
    player_black.jogando = false;
    player_blank.winner = false;
    player_black.winner = false;
    player_blank.time = 600000;
    player_black.time = 600000;

    time_blank.innerText = formatarTempo(player_blank.time);
    black_time.innerText = formatarTempo(player_black.time);

    document.getElementById("sala_derrota").style.display = "none";
    document.getElementById("game").style.display = "none";
    sala_config.style.display = "block";

    render_Table(mundo, CELL, ctx, Pieces, player_black, player_blank);
    upLoad_position(Pieces, ctx, Down_pieces);
}
function finalizarJogo(vencedor, motivo) {
    jogoEncerrado = true;
    clearInterval(gameInterval);
    gameInterval = null;
    let sala_derrota = document.getElementById("sala_derrota");
    // Trava as jogadas.
    player_black.jogando = false;
    player_blank.jogando = false;
    vencedor.winner = true;

    document.getElementById("game").style.display = "none";
    sala_derrota.innerHTML = `
    <h2>As ${vencedor.color} venceram por Xeque Mate</h2>
    <br>
    <button id="bt_reiniciar">reiniciar</button>
    `;
    sala_derrota.style.display = "block";
    document.getElementById("bt_reiniciar").addEventListener("click",()=>{
        resetarPartida();

    });
}

function loop_time() {
    if (jogoEncerrado) return;

    // 1. Desconta 1 segundo (1000ms) de quem está na vez
    if (player_blank.jogando) {
        player_blank.time = Math.max(0, player_blank.time - 1000);
    } else if (player_black.jogando) {
        player_black.time = Math.max(0, player_black.time - 1000);
    }

    // 2. Atualiza a tela (HTML)
    time_blank.innerText = formatarTempo(player_blank.time);
    black_time.innerText = formatarTempo(player_black.time);

    // 3. Verifica se o tempo de alguém zerou
    if (player_blank.time <= 0) {
        finalizarJogo(player_black, "tempo das brancas esgotado");
        return;
    }
    if (player_black.time <= 0) {
        finalizarJogo(player_blank, "tempo das pretas esgotado");
        return;
    }

    // 4. Verifica se algum Rei caiu com mate === true em Down_pieces
    const reiBrancoCaiu = Down_pieces.some(
        (p) => p.color === "white" && p.mate === true
    );
    const reiPretoCaiu = Down_pieces.some(
        (p) => p.color === "black" && p.mate === true
    );

    if (reiBrancoCaiu) {
        finalizarJogo(player_black, "mate");
    } else if (reiPretoCaiu) {
        finalizarJogo(player_blank, "mate");
    }
}

// Evento que inicia o jogo no botão play-alony
Play_alony_bt.addEventListener("click", () => {
    if (gameInterval || jogoEncerrado) return;
    loop_time(); // já mostra 10:00 na hora sem esperar 1s
    gameInterval = setInterval(loop_time, 1000);
});



