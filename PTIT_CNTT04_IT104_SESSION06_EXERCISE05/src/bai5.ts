class Account {
    public id: number;
    public userName: string;
    private password: string;
    public islogin: boolean; // là true nếu đã đăng nhập, false nếu chưa
    public role: string;
    constructor(id: number, userName: string, password: string, islogin: boolean, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.islogin = islogin;
        this.role = role;
    }
    public Login(password: string): void {
        if (this.password === password) {
            this.islogin = true;
            console.log(` đăng nhập thành công `);

        } else {
            console.log(` đăng nhập thất bại `);
            this.islogin = false;
        }
    }
    public logout(): void {
        if (this.islogin) {
            this.islogin = false;
            console.log(` đăng xuất thành công `);
        } else {
            console.log(` bạn chưa đăng nhập `);
        }



    }
}
class userAcc extends Account {
    private status: string;
    constructor(id: number, userName: string, password: string, islogin: boolean, role: string, status: string) {
        super(id, userName, password, islogin, role);
        this.status = status;
    }
    public override Login(password: string): void {
        if (this.status === "active") {
            super.Login(password);

        } else {
            console.log(` tài khoản đã bị khoá  `);
            return;
        }

    }
}
const user1 = new userAcc(1, "user1", "password123", false, "user", "active");
user1.Login("password123");
user1.logout();
const user2 = new userAcc(2, "user2", "wrongpassword", false, "user", "inactive");
user2.Login("wrongpassword");
user2.logout();