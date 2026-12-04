import { Component } from '@angular/core';
import { DbzModule } from './dbz/dbz-module';

@Component({
  imports: [DbzModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
