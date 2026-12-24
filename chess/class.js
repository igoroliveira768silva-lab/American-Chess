export class Casa{
    constructor(linha,coluna,cell){
        this.linha = linha;
        this.coluna = coluna;
        this.cell = cell;
        this.space = null;
        this.casa_color = null;
        this.capturado = false;
    }
}