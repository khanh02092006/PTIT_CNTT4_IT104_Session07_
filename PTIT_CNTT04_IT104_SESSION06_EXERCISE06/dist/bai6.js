// Lớp cha Account
class Account {
    constructor(id, username, password, isLogin, role) {
        this.id = id;
        this.userName = username;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    login(password) {
        if (this.password === password) {
            console.log("Đăng nhập thành công");
            this.isLogin = true;
        }
        else {
            console.log("Đăng nhập thất bại");
            this.isLogin = false;
        }
    }
    logout() {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }
        else {
            console.log("Bạn chưa đăng nhập");
        }
    }
}
// Lớp userAcc
class userAcc extends Account {
    constructor(id, username, password, isLogin, role, status) {
        super(id, username, password, isLogin, role);
        this.status = status;
    }
    login(password) {
        if (this.status === "banned") {
            console.log(`Tài khoản ${this.userName} đã bị khóa`);
            return;
        }
        super.login(password);
    }
}
// Danh sách tất cả user
const allUsers = [];
// Lớp adminAcc
class adminAcc extends Account {
    banUser(userName) {
        const user = allUsers.find(u => u.userName === userName);
        if (user) {
            user.status = "banned";
            console.log(`Admin ${this.userName} đã cấm tài khoản ${user.userName}`);
        }
        else {
            console.log("Không tìm thấy user theo userName");
        }
    }
}
const u1 = new userAcc(1, "alice", "123456", false, "user", "active");
const u2 = new userAcc(2, "bob", "abcdef", false, "user", "active");
allUsers.push(u1, u2);
const admin = new adminAcc(99, "superadmin", "adminpass", false, "admin");
console.log(u1.status);
admin.banUser("alice");
console.log(u1.status);
