import { IEntidade, Plano, CriarAlunoDTO } from "../interfaces";
import { ValidationError } from "../errors";

const PLANOS_VALIDOS: Plano[] = [
  "Básico",
  "Premium",
  "VIP"
];

export class Aluno implements IEntidade {
  private _id: number;
  private _nome!: string;
  private _email!: string;
  private _plano!: Plano;
  private _mensalidade!: number;
  private _ativo: boolean;

  constructor(
    id: number,
    nome: string,
    email: string,
    plano: Plano,
    mensalidade: number,
    ativo: boolean = true
  ) {
    this._id = id;
    this.nome = nome;
    this.email = email;
    this.plano = plano;
    this.mensalidade = mensalidade;
    this._ativo = ativo;
  }

  get id(): number {
    return this._id;
  }

  get nome(): string {
    return this._nome;
  }

  set nome(valor: string) {
    if (!valor.trim()) {
      throw new ValidationError([
        "Nome não pode ser vazio"
      ]);
    }

    this._nome = valor;
  }

  get email(): string {
    return this._email;
  }

  set email(valor: string) {
    if (!valor.includes("@")) {
      throw new ValidationError([
        "Email inválido"
      ]);
    }

    this._email = valor;
  }

  get plano(): Plano {
    return this._plano;
  }

  set plano(valor: Plano) {
    if (!PLANOS_VALIDOS.includes(valor)) {
      throw new ValidationError([
        "Plano inválido"
      ]);
    }

    this._plano = valor;
  }

  get mensalidade(): number {
    return this._mensalidade;
  }

  set mensalidade(valor: number) {
    if (valor <= 0) {
      throw new ValidationError([
        "Mensalidade deve ser maior que 0"
      ]);
    }

    this._mensalidade = valor;
  }

  get ativo(): boolean {
    return this._ativo;
  }

  desativar(): void {
    this._ativo = false;
  }

  ativar(): void {
    this._ativo = true;
  }

  descrever(): string {
    return `${this.nome} (${this.plano}, R$ ${this.mensalidade}, ${
      this.ativo ? "ativo" : "inativo"
    })`;
  }

  static validar(dados: CriarAlunoDTO): void {
    const erros: string[] = [];

    if (!dados.nome?.trim()) {
      erros.push("Nome é obrigatório");
    }

    if (!dados.email?.includes("@")) {
      erros.push("Email inválido");
    }

    if (!PLANOS_VALIDOS.includes(dados.plano)) {
      erros.push("Plano inválido");
    }

    if (dados.mensalidade <= 0) {
      erros.push("Mensalidade deve ser maior que 0");
    }

    if (erros.length > 0) {
      throw new ValidationError(erros);
    }
  }

  static fromJSON(obj: any): Aluno {
    return new Aluno(
      obj.id,
      obj.nome,
      obj.email,
      obj.plano,
      obj.mensalidade,
      obj.ativo
    );
  }

  toJSON(): Record<string, unknown> {
    return {
      id: this.id,
      nome: this.nome,
      email: this.email,
      plano: this.plano,
      mensalidade: this.mensalidade,
      ativo: this.ativo
    };
  }
}