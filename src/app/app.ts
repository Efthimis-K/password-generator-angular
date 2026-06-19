import { Component, signal } from '@angular/core';
import { PasswordExplanation } from './components/password-explanation/password-explanation';
import { PasswordGenerator } from './components/password-generator/password-generator';
import { Header } from './components/header/header';
// import { PwnedChecker } from './pwned-checker/pwned-checker';
import { PwnedChecker } from './components/pwned-checker/pwned-checker';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    PasswordGenerator,
    PasswordExplanation,
    PwnedChecker],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('password-app');
}
