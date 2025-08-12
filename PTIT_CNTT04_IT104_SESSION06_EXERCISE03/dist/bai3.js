class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(` tên động vật :${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log(" meo meo");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log(" gâu gâu ");
    }
}
const mycat = new Cat("Mimi");
mycat.printName();
mycat.makeNoise();
const mydog = new Dog("Bobby");
mydog.printName();
mydog.makeNoise();
