class NhanVien {
    public name: string;
    protected company: string;
    private phone: number;
    constructor(name: string, company: string, phone: number) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    publicprinntInfo(): void {
        console.log(` tên: ${this.name}, công ty: ${this.company}, số điện thoại: ${this.phone}`);

    }


}
class QuanLy extends NhanVien {
    private teamsize: number;
    constructor(name: string, company: string, phone: number, teamsize: number) {
        super(name, company, phone);
        this.teamsize = teamsize;
    }
    public override publicprinntInfo(): void {
        super.publicprinntInfo();
        console.log(`so luong thanh vien: ${this.teamsize}`);


    }
}
const NhanVien1 = new NhanVien("Nguyen Van A", "PTIT", 123456789);
NhanVien1.publicprinntInfo();
const QuanLy1 = new QuanLy("Nguyen Van B", "PTIT", 987654321, 5);
QuanLy1.publicprinntInfo();
