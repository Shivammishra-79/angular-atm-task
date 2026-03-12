import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-atm',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './atm.html',
  styleUrls: ['./atm.css']
})
export class Atm {

  balance = 0;
  amount: number | null = null;
  mode = 'deposit';

  transactions: any[] = [];

  submitTransaction() {

    if (!this.amount || this.amount <= 0) {
      return;
    }

    const today = new Date().toLocaleDateString();

    if (this.mode === 'deposit') {

      this.balance += this.amount;

      this.transactions.unshift({
        date: today,
        type: 'Deposit',
        amount: this.amount
      });

    }

    if (this.mode === 'credit') {

      if (this.amount > this.balance) {
        alert("Insufficient balance");
        return;
      }

      this.balance -= this.amount;

      this.transactions.unshift({
        date: today,
        type: 'Withdrawal',
        amount: this.amount
      });

    }

    this.amount = null;

  }

}