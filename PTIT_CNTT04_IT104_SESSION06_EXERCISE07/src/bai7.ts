class Account {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: "active" | "inactive";

    constructor(accountNumber: string, initialBalance: number = 0) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.history = [];
        this.status = "active";
    }

    public deposit(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền nạp phải lớn hơn 0");
            return;
        }
        this.balance += amount;
        this.history.push(`Nạp: +${amount} | Số dư: ${this.balance}`);
        console.log(`✅ Nạp thành công ${amount}. Số dư hiện tại: ${this.balance}`);
    }

    public withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0");
            return;
        }
        if (amount > this.balance) {
            console.log("❌ Số dư không đủ để rút");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
        console.log(` Rút thành công ${amount}. Số dư hiện tại: ${this.balance}`);
    }

    public showHistory(): void {
        console.log(` Lịch sử giao dịch tài khoản ${this.accountNumber}:`);
        if (this.history.length === 0) {
            console.log("Chưa có giao dịch nào.");
            return;
        }
        this.history.forEach((entry, i) => console.log(`${i + 1}. ${entry}`));
    }
}

class SavingAccount extends Account {
    private interestRate: number; // %

    constructor(accountNumber: string, initialBalance: number, interestRate: number) {
        super(accountNumber, initialBalance);
        this.interestRate = interestRate;
    }

    public override withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0");
            return;
        }
        // Không cho rút quá số dư (không âm)
        if (amount > this.balance) {
            console.log(" Số dư không đủ để rút");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
        console.log(`✅ Rút thành công ${amount}. Số dư hiện tại: ${this.balance}`);
    }
}

const mySavingAcc = new SavingAccount("123456789", 5000, 3.5);

mySavingAcc.deposit(2000);
mySavingAcc.withdraw(3000);
mySavingAcc.withdraw(5000);
mySavingAcc.withdraw(4000);

mySavingAcc.showHistory();
