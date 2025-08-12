class Account {
    constructor(id, userName, password, islogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.islogin = islogin;
        this.role = role;
    }
    Login(password) {
        if (this.password === password) {
            this.islogin = true;
            console.log(` đăng nhập thành công `);
        }
        else {
            console.log(` đăng nhập thất bại `);
            this.islogin = false;
        }
    }
    logout() {
        if (this.islogin) {
            this.islogin = false;
            console.log(` đăng xuất thành công `);
        }
        else {
            console.log(` bạn chưa đăng nhập `);
        }
    }
}
class userAcc extends Account {
    constructor(id, userName, password, islogin, role, status) {
        super(id, userName, password, islogin, role);
        this.status = status;
    }
    Login(password) {
        if (this.status === "active") {
            super.Login(password);
        }
        else {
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
