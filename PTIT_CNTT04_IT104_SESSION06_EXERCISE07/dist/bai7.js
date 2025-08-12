class Account {
    constructor(accountNumber, initialBalance = 0) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.history = [];
        this.status = "active";
    }
    deposit(amount) {
        if (amount <= 0) {
            console.log(" số tiền phải nạp lớn hơn 0");
            return;
        }
        this.balance += amount;
        this.history.push(` nạp ${amount} | số dư ${this.balance}`);
        console.log(` nạp thành công ${amount}  - số dư hiện tại là ${this.balance}`);
    }
}
