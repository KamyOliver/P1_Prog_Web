
import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Cliente } from '../model/cliente';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  private http = inject(HttpClient);
  private router = inject(Router);

  usuario: Cliente = new Cliente();

  enviado = false;
  carregando = false;
  erro = '';

  entrar(form: NgForm): void {

    if (form.invalid || this.carregando) {
      form.control.markAllAsTouched();
      return;
    }

    this.enviado = false;
    this.erro = '';
    this.carregando = true;

    this.http.post<{
      mensagem: string;
      token: string;
      usuario: {
        id: number;
        nome: string;
        email: string;
      };
    }>(
      'http://127.0.0.1:3000/api/usuarios/login',
      {
        email: this.usuario.email,
        senha: this.usuario.senha
      }
    ).subscribe({

      next: (resposta) => {

        sessionStorage.setItem('token', resposta.token);

        sessionStorage.setItem(
          'usuario',
          JSON.stringify(resposta.usuario)
        );

        this.enviado = true;
        this.carregando = false;
        this.usuario.senha = '';

        this.router.navigate(['/']);

      },

      error: (resposta) => {

        this.erro = resposta.error?.mensagem ||
          'Não foi possível realizar o login. Tente novamente.';

        this.carregando = false;

      }

    });
  }
}
