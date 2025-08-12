class Person {
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        console.log(`Tên: ${this.name}`);
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(` mã sinh viên:${this.id} - tên sinh viên:${this.name}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(` tên giáo viên ${this.name} - môn dạy: ${this.subject}`);
    }
}
const student1 = new Student("Nguyen Van A", 12345);
student1.displayInfo();
const teacher1 = new Teacher("Tran Thi B", "Toán");
teacher1.displayInfo();
