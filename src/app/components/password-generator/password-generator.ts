import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PasswordGeneratorService } from '../../services/password-generator';
import { EntropyService } from '../../services/entropy';

@Component({
  selector: 'app-password-generator',
  imports: [CommonModule, FormsModule],
  templateUrl: './password-generator.html',
  styleUrl: './password-generator.scss',
})
export class PasswordGenerator {
  // password length
  passwordLength: number = 8;
  // include uppercase letters
  includeUppercase: boolean = false;
  // include numbers
  includeNumbers: boolean = false;
  // include symbols
  includeSymbols: boolean = false;
  // generated password
  generatedPassword: string = '';
  // password entropy
  passwordEntropy: number = 0;
  // password strength
  passwordStrength: string = 'Very Weak';
  // password strength color
  passwordStrengthColor: string = 'red';

  // constructor
  constructor(
    // initialize the password generator
    public passwordgeneratorService: PasswordGeneratorService,
    public entropyService: EntropyService
  ) { }

  // generate password function
  generatePassword(): void {
    const { password } = this.passwordgeneratorService.generatePassword(
      this.passwordLength,
      this.includeUppercase,
      this.includeNumbers,
      this.includeSymbols
    );
    this.generatedPassword = password;
    this.passwordEntropy = this.entropyService.calculatePasswordEntropy(password);
    this.updatePasswordStrength();
  }

  // function to update password strength based on entropy
  updatePasswordStrength(): void {
    if (this.passwordEntropy < 36) {
      this.passwordStrength = 'Very Weak';
      this.passwordStrengthColor = 'red';
    } else if (this.passwordEntropy < 60) {
      this.passwordStrength = 'Weak';
      this.passwordStrengthColor = 'orange';
    } else if (this.passwordEntropy < 80) {
      this.passwordStrength = 'Medium';
      this.passwordStrengthColor = 'yellow';
    } else if (this.passwordEntropy < 100) {
      this.passwordStrength = 'Strong';
      this.passwordStrengthColor = 'green';
    } else {
      this.passwordStrength = 'Very Strong';
      this.passwordStrengthColor = 'blue';
    }
  }

  // onpasswordchange function
  onPasswordChange(newPassword: string): void {
    if (!newPassword) {
      this.passwordEntropy = 0;
      this.passwordStrength = 'Very Weak';
      this.passwordStrengthColor = 'red';
      return;
    }

    this.passwordEntropy = this.entropyService.calculatePasswordEntropy(newPassword);
    this.updatePasswordStrength();
  }

  // copy new password to clipboard
  copyPassword(): void {
    navigator.clipboard.writeText(this.generatedPassword).then(() => {
      console.log('Password copied to clipboard');
      alert('Password copied to clipboard');
    }).catch(err => {
      console.error('Failed to copy password: ', err);
      alert('Failed to copy password');
    });
  }

  // calculate password strength width entropy
  calculateStrengthWidth(entropy: number): number {
    const maxEntropy = 128;
    const normalizedEntropy = Math.min(entropy, maxEntropy);
    // convert to percentage and return
    return (normalizedEntropy / maxEntropy) * 100;
  }

}
