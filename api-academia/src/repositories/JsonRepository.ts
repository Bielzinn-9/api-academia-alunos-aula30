import { readFile, writeFile } from "fs/promises";
import { IEntidade } from "../interfaces";
import { NotFoundError } from "../errors";

export class JsonRepository<T extends IEntidade> {
  constructor(
    private arquivo: string,
    private fromJSON: (obj: any) => T
  ) {}

  private async carregar(): Promise<T[]> {
    try {
      const dados = await readFile(this.arquivo, "utf-8");
      const json = JSON.parse(dados);

      return json.map((obj: any) => this.fromJSON(obj));
    } catch {
      return [];
    }
  }

  private async salvar(dados: T[]): Promise<void> {
    await writeFile(
      this.arquivo,
      JSON.stringify(dados, null, 2)
    );
  }

  public async listarTodos(): Promise<T[]> {
    return await this.carregar();
  }

  public async buscarPorId(id: number): Promise<T> {
    const dados = await this.carregar();

    const item = dados.find((dado) => dado.id === id);

    if (!item) {
      throw new NotFoundError("Registro");
    }

    return item;
  }

  public async adicionar(item: T): Promise<void> {
    const dados = await this.carregar();

    dados.push(item);

    await this.salvar(dados);
  }

  public async atualizar(id: number, novoItem: T): Promise<void> {
    const dados = await this.carregar();

    const indice = dados.findIndex((dado) => dado.id === id);

    if (indice === -1) {
      throw new NotFoundError("Registro");
    }

    dados[indice] = novoItem;

    await this.salvar(dados);
  }

  public async remover(id: number): Promise<void> {
    const dados = await this.carregar();

    const indice = dados.findIndex((dado) => dado.id === id);

    if (indice === -1) {
      throw new NotFoundError("Registro");
    }

    dados.splice(indice, 1);

    await this.salvar(dados);
  }
}