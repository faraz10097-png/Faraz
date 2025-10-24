export enum ScreenState {
    BIOMETRIC_LOGIN = 'BIOMETRIC_LOGIN',
    PIN_ENTRY = 'PIN_ENTRY',
    MENU = 'MENU',
    WITHDRAW = 'WITHDRAW',
    DEPOSIT = 'DEPOSIT',
    BALANCE = 'BALANCE',
    TRANSACTION_COMPLETE = 'TRANSACTION_COMPLETE'
}

export interface UserAccount {
    name: string;
    fatherName: string;
    accountNumber: string;
}

export interface ReceiptData {
    type: 'Withdrawal' | 'Deposit';
    account: UserAccount;
    date: Date;
    amount: number;
    newBalance: number;
}
