# ATM Machine - Angular Task

This project is a simple ATM dashboard built using Angular.  
It allows users to deposit money, withdraw money, and view transaction history.

## Features

- View current account balance
- Deposit money
- Withdraw money (Credit)
- Insufficient balance validation
- Transaction history table with date
- Dynamic balance update

## Technologies Used

- Angular
- TypeScript
- HTML
- CSS
- Angular Forms (ngModel)

## How It Works

1. User enters an amount in the input field.
2. Selects the transaction type:
   - Deposit
   - Credit (Withdraw)
3. Clicks the **Submit** button.
4. The balance updates instantly.
5. The transaction is added to the history table.

## Project Structure
src
└── app
├── atm
│ ├── atm.ts
│ ├── atm.html
│ └── atm.css
├── app.ts
├── app.html
└── app.css

## How to Run

Install dependencies:
npm install

Run the project:
ng serve

Open in browser:
http://localhost:4200

## Author

Shivam Mishra
