class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`Tăng tốc ${this.name} thêm ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    slowDown(amount) {
        this.speed -= amount;
        if (this.speed < 0) {
            this.speed = 0;
        }
        else {
            console.log(`giam toc ${this.name} thêm ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
        }
    }
    printInfo() {
        console.log(`Tên phương tiện: ${this.name}, Tốc độ: ${this.speed} km/h, ID: ${this.id}`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    printInfo() {
        super.printInfo();
        console.log(`Số bánh: 2, Số số: ${this.gear}`);
    }
}
const bicycle1 = new Bicycle("Xe đạp thể thao", 20, 1, 18);
bicycle1.printInfo();
bicycle1.speedUp(10);
bicycle1.slowDown(5);
bicycle1.printInfo();
