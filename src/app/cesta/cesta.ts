
import {
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
  ChangeDetectorRef
} from '@angular/core';

import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

import { RouterLink } from '@angular/router';
import { ItemCesta } from '../model/item-cesta';
import { Produto } from '../model/produto';
import { CarrinhoService } from '../services/carrinho.service';
import { Observable, switchMap, finalize } from 'rxjs';

@Component({
  selector: 'app-cesta',
  imports: [CommonModule, RouterLink],
  templateUrl: './cesta.html',
  styleUrl: './cesta.css',
})
export class Cesta implements OnInit {

  lista: ItemCesta[] = [];
  total: number = 0;
  compraFinalizada: boolean = false;
  totalPago: number = 0;
  carregando: boolean = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private carrinhoService: CarrinhoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.carregarCesta();
    }
  }

  // Buscar os produtos no MySQL
  carregarCesta(): void {
    this.executar();
  }

  // Executar operações e atualizar a cesta
  private executar(operacao?: Observable<unknown>): void {
    if (this.carregando) return;

    this.carregando = true;

    const consulta = operacao
      ? operacao.pipe(
          switchMap(() => this.carrinhoService.consultar())
        )
      : this.carrinhoService.consultar();

    consulta.pipe(
      finalize(() => {
        this.carregando = false;
        this.cdr.markForCheck();
      })
    ).subscribe({
      next: (dados) => {
        this.lista = dados.itens.map(dado => {
          const item = new ItemCesta();

          item.produto = Object.assign(new Produto(), dado);
          item.quantidade = Number(dado.quantidade);
          item.valorTotal = Number(dado.subtotal);

          return item;
        });

        this.total = Number(dados.total);
        this.cdr.markForCheck();
      },

      error: (erro) => {
        console.error('Erro no carrinho:', erro);

        alert(
          erro.error?.mensagem ||
          'Erro ao acessar o carrinho'
        );
      }
    });
  }

  // Aumentar quantidade
  aumentarQuantidade(item: ItemCesta): void {
    if (item.quantidade < item.produto.estoque) {
      this.executar(
        this.carrinhoService.atualizar(
          item.produto.codigo,
          item.quantidade + 1
        )
      );
    }
  }

  // Diminuir quantidade
  diminuirQuantidade(item: ItemCesta): void {
    if (item.quantidade > 1) {
      this.executar(
        this.carrinhoService.atualizar(
          item.produto.codigo,
          item.quantidade - 1
        )
      );
    }
  }

  // Remover produto
  remover(item: ItemCesta): void {
    this.executar(
      this.carrinhoService.remover(item.produto.codigo)
    );
  }

  // Esvaziar carrinho
  limparCesta(): void {
    this.executar(
      this.carrinhoService.limpar()
    );
  }

  // Atualizar total
  calcularTotal(): void {
    this.total = this.lista.reduce(
      (soma, item) => soma + item.valorTotal,
      0
    );
  }

  // Finalizar compra
  finalizarCompra(): void {
    if (this.lista.length === 0 || this.carregando) {
      return;
    }

    this.carregando = true;

    this.carrinhoService.finalizar().pipe(
      finalize(() => {
        this.carregando = false;
        this.cdr.markForCheck();
      })
    ).subscribe({
      next: (resposta) => {
        this.totalPago = Number(resposta.valorTotal);
        this.compraFinalizada = true;
        this.lista = [];
        this.total = 0;

        this.cdr.markForCheck();
      },

      error: (erro) => {
        console.error('Erro ao finalizar compra:', erro);

        alert(
          erro.error?.mensagem ||
          'Erro ao finalizar compra'
        );
      }
    });
  }

  novaCompra(): void {
    this.compraFinalizada = false;
    this.carregarCesta();
  }
}
