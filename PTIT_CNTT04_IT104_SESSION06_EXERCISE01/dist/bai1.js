class NhanVien {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    publicprinntInfo() {
        console.log(` tên: ${this.name}, công ty: ${this.company}, số điện thoại: ${this.phone}`);
    }
}
class QuanLy extends NhanVien {
    constructor(name, company, phone, teamsize) {
        super(name, company, phone);
        this.teamsize = teamsize;
    }
    publicprinntInfo() {
        super.publicprinntInfo();
        console.log(`so luong thanh vien: ${this.teamsize}`);
    }
}
const NhanVien1 = new NhanVien("Nguyen Van A", "PTIT", 123456789);
NhanVien1.publicprinntInfo();
const QuanLy1 = new QuanLy("Nguyen Van B", "PTIT", 987654321, 5);
QuanLy1.publicprinntInfo();
