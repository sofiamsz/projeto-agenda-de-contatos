import { DatabaseModel } from "./DatabaseModel.js";
import { type ContatoDTO } from "../interface/ContatoDTO.js";

const database = new DatabaseModel().pool

class Contato {
  private idContato: number = 0;
  private nome: string;
  private telefone: string;
  private email: string;
  private endereco: string;
  private aniversario: Date;
  private situacao: boolean = true;

  constructor(
    _nome: string,
    _telefone?: string,
    _email?: string,
    _endereco?: string,
    _aniversario?: Date
  ) {
    this.nome = _nome;
    this.telefone = _telefone || '';
    this.email = _email || '';
    this.endereco = _endereco || '';
    this.aniversario = _aniversario || new Date('1900-01-01');
  }

  public getIdContato(): number {
    return this.idContato;
  }

  public setIdContato(_idContato: number): void {
    this.idContato = _idContato;
  }

  public getNome(): string {
    return this.nome;
  }

  public setNome(_nome: string): void {
    this.nome = _nome;
  }

  public getTelefone(): string {
    return this.telefone;
  }

  public setTelefone(_telefone: string): void {
    this.telefone = _telefone;
  }

  public getEmail(): string {
    return this.email;
  }

  public setEmail(_email: string): void {
    this.email = _email;
  }

  public getEndereco(): string {
    return this.endereco;
  }

  public setEndereco(_endereco: string): void {
    this.endereco = _endereco;
  }

  public getAniversario(): Date {
    return this.aniversario;
  }

  public setAniversario(_aniversario: Date): void {
    this.aniversario = _aniversario;
  }

  public getSituacao(): boolean {
    return this.situacao
  }

  public setSituacao(_situacao: boolean): void {
    this.situacao = _situacao;
  }

  static async listarContatos(): Promise<Array<Contato> | null> {
    try {
      let listaDeContatos: Array<Contato> = [];

      const querySelectContatos = `SELECT * FROM contato WHERE situacao=TRUE;`;

      const respostaBD = await database.query(querySelectContatos);

      respostaBD.rows.forEach((contatoBD) => {
        const novoContato: Contato = new Contato(
          contatoBD.nome,
          contatoBD.telefone,
          contatoBD.email,
          contatoBD.endereco,
          contatoBD.aniversario
        );

        novoContato.setIdContato(contatoBD.id_contato);
        novoContato.setSituacao(contatoBD.situacao);

        listaDeContatos.push(novoContato);
      });

      return listaDeContatos;
    } catch (error) {
      console.error(`Erro na consulta com o banco de dados. ${error}`);
      return null;
    }

  }

  static async buscarContato(idContato: number): Promise<Contato | null> {
    try {
      const querySelectContato = 'SELECT * FROM contato WHERE id_contato=$1 AND situacao=TRUE;';

      const respostaBD = await database.query(querySelectContato, [idContato]);

      const novoContato: Contato = new Contato(
        respostaBD.rows[0].nome,
        respostaBD.rows[0].telefone,
        respostaBD.rows[0].email,
        respostaBD.rows[0].endereco,
        respostaBD.rows[0].aniversario
      );

      novoContato.setIdContato(respostaBD.rows[0].id_contato);
      novoContato.setSituacao(respostaBD.rows[0].situacao);

      return novoContato;

    } catch (error) {
      console.error(`Erro na consulta ao banco de dados. ${error}`);

      return null;
    }
  }

  static async cadastrarContato(contato: ContatoDTO): Promise<boolean> {
    try {
      const queryInsertContato = `INSERT INTO contato (nome, telefone, email, endereco, aniversario) VALUES ($1, $2, $3, $4, $5)RETURNING id_contato;`;

      const respostaBD = await database.query(queryInsertContato, [
        contato.nome.toUpperCase(),
        contato.telefone,
        contato.email?.toLowerCase(),
        contato.endereco?.toLowerCase(),
        contato.aniversario ? contato.aniversario.toISOString().split('T') [0] : null
      ]);

      if (respostaBD.rows.length > 0) {
        console.info(`Contato cadastrado com sucesso. ID: ${respostaBD.rows[0].id_contato}.`);
        return true;
      
      }

      return false;
    } catch (error) {
      console.error(`Erro na consulta ao banco de dados. ${error}`);
      return false;
    }
  }

  static async removerContato(idContato: number): Promise<Boolean> {
    try {
      const queryRemoverContato = `DELETE FROM contato WHERE id_contato=$1;`;

      const respostaBD = await database.query(queryRemoverContato, [idContato]);

      if (respostaBD.rowCount != 0) {
        console.info(`Contato removido com sucesso.`);
        return true;
      }

      return false;
    } catch (error) {
      console.error(`Erro na consulta ao banco de dados. ${error}`);
      return false;
      
    }
  }
}

export default Contato;