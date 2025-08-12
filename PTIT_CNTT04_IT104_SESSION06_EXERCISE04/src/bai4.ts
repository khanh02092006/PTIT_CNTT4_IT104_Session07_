abstract class Person {
    public name: string;
    constructor(name: string) {
        this.name = name;
    }
    public displayInfo(): void {
        console.log(`Tên: ${this.name}`);
    }


}
class Student extends Person {
    private id: number;
    constructor(name: string, id: number) {
        super(name);
        this.id = id;

    }
    public override displayInfo(): void {
        console.log(` mã sinh viên:${this.id} - tên sinh viên:${this.name}`)
    }
}
class Teacher extends Person {
    private subject: string;
    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }
    public override displayInfo(): void {
        console.log(` tên giáo viên ${this.name} - môn dạy: ${this.subject}`);
    }

}
const student1 = new Student("Nguyen Van A", 12345);
student1.displayInfo();
const teacher1 = new Teacher("Tran Thi B", "Toán");
teacher1.displayInfo();