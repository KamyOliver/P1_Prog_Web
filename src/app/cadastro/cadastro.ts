
import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Cliente } from '../model/cliente';

@Component({
  imports: [FormsModule],
  selector: 'app-cadastro',
  styleUrl: './cadastro.css',
  templateUrl: './cadastro.html',
})
export class Cadastro {

  private http = inject(HttpClient);

  cliente: Cliente = new Cliente();
  enviado = false;
  carregando = false;
  erro = '';

  cadastrar(form: NgForm): void {

    if (form.invalid || this.carregando) {
      form.control.markAllAsTouched();
      return;
    }

    this.enviado = false;
    this.erro = '';
    this.carregando = true;

    this.http.post<{ mensagem: string; id: number }>(
      'http://127.0.0.1:3000/api/usuarios/cadastro',
      {
        nome: this.cliente.nome,
        email: this.cliente.email,
        telefone: this.cliente.telefone,
        documento: this.cliente.documento,
        senha: this.cliente.senha,
        logradouro: this.cliente.logradouro
      }
    ).subscribe({

      next: () => {
        this.enviado = true;
        this.cliente = new Cliente();
        form.resetForm(this.cliente);
        this.carregando = false;
      },

      error: (resposta) => {
        this.erro = resposta.error?.mensagem ||
          'Não foi possível realizar o cadastro. Tente novamente.';

        this.carregando = false;
      }

    });
  }
}

