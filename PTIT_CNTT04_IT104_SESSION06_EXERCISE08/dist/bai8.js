class Account {
    constructor(accountNumber, initialBalance = 0) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.history = [];
        this.status = "active";
    }
    deposit(amount) {
        if (amount <= 0) {
            console.log("Số tiền nạp phải lớn hơn 0");
            return;
        }
        this.balance += amount;
        this.history.push(`Nạp: +${amount} | Số dư: ${this.balance}`);
        console.log(` Nạp ${amount}. Số dư: ${this.balance}`);
    }
    withdraw(amount) {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0");
            return;
        }
        if (amount > this.balance) {
            console.log(" Số dư không đủ để rút");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
        console.log(` Rút ${amount}. Số dư: ${this.balance}`);
    }
    showHistory() {
        console.log(` Lịch sử giao dịch ${this.accountNumber}:`);
        if (this.history.length === 0) {
            console.log("Chưa có giao dịch nào.");
            return;
        }
        this.history.forEach((h, i) => console.log(`${i + 1}. ${h}`));
    }
}
class CheckingAccount extends Account {
    constructor(accountNumber, initialBalance, overdraftLimit) {
        super(accountNumber, initialBalance);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(amount) {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0");
            return;
        }
        const available = this.balance + this.overdraftLimit;
        if (amount > available) {
            console.log(` Vượt hạn mức thấu chi. Có thể rút tối đa: ${available} (Số dư: ${this.balance}, Hạn mức: ${this.overdraftLimit})`);
            return;
        }
        const oldBalance = this.balance;
        this.balance -= amount;
        const usedOverdraft = this.balance < 0;
        this.history.push(`Rút: -${amount} | Số dư: ${this.balance}` + (usedOverdraft ? " (đang dùng thấu chi)" : ""));
        console.log(`Rút ${amount}. Số dư: ${oldBalance} -> ${this.balance}` + (usedOverdraft ? " (đang dùng thấu chi)" : ""));
    }
}
const ca = new CheckingAccount("CA-001", 1000, 500);
ca.deposit(300);
ca.withdraw(1000);
ca.withdraw(600);
ca.withdraw(300);
ca.showHistory();
