import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterLink],
})
export class HomePage {
  dogImage: string = '';
  loading: boolean = false;

  constructor(private http: HttpClient) {}

  getRandomDog() {
    this.loading = true;
    this.http.get<any>('https://dog.ceo/api/breeds/image/random')
      .subscribe({
        next: (response) => {
          this.dogImage = response.message;
          this.loading = false;
        },
        error: (err) => {
          console.error('Erro ao buscar imagem:', err);
          this.loading = false;
        }
      });
  }
}
