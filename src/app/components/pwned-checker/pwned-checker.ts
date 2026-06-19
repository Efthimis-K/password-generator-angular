import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PwnedPasswordChecker } from '../../services/pwned-password-checker';

@Component({
  selector: 'app-pwned-checker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pwned-checker.html',
  styleUrls: ['./pwned-checker.scss'],
})
export class PwnedChecker {
  password: string = '';
  passwordStatus: boolean | null | 'error' = null;

  // constructor
  constructor(
    private passwordcheckerservice: PwnedPasswordChecker,
    private cdr: ChangeDetectorRef
  ) { }

  // check password
  checkPassword() {
    if (!this.password) return

    this.passwordcheckerservice.checkPassword(this.password)
      .subscribe((status) => {
        this.passwordStatus = status;
        this.cdr.detectChanges();
      });
  }

  // onpassword input
  onPasswordInput() {
    this.passwordStatus = null;
  }

}
