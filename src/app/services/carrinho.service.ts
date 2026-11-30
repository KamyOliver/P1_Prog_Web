
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto } from '../model/produto';

export interface ItemCarrinhoAPI extends Produto {
  id: number;
  quantidade: number;
  subtotal: number;
}

export interface CarrinhoAPI {
  itens: ItemCarrinhoAPI[];
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {

  private http = inject(HttpClient);
  private apiUrl = 'http://127.0.0.1:3000/api';

  private headers(): HttpHeaders {
    const token = sessionStorage.getItem('token') || '';

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  consultar(): Observable<CarrinhoAPI> {
    return this.http.get<CarrinhoAPI>(
      `${this.apiUrl}/carrinho`,
      { headers: this.headers() }
    );
  }

  adicionar(codigo: string, quantidade: number = 1) {
    return this.http.post(
      `${this.apiUrl}/carrinho/itens`,
      { codigo, quantidade },
      { headers: this.headers() }
    );
  }

  atualizar(codigo: string, quantidade: number) {
    return this.http.put(
      `${this.apiUrl}/carrinho/itens/${encodeURIComponent(codigo)}`,
      { quantidade },
      { headers: this.headers() }
    );
  }

  remover(codigo: string) {
    return this.http.delete(
      `${this.apiUrl}/carrinho/itens/${encodeURIComponent(codigo)}`,
      { headers: this.headers() }
    );
  }

  limpar() {
    return this.http.delete(
      `${this.apiUrl}/carrinho`,
      { headers: this.headers() }
    );
  }

  finalizar() {
    return this.http.post<{
      mensagem: string;
      pedidoId: number;
      valorTotal: number;
      status: string;
    }>(
      `${this.apiUrl}/pedidos`,
      {},
      { headers: this.headers() }
    );
  }
}
