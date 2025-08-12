abstract class Animal {
    public name: string;
    constructor(name: string) {
        this.name = name;
    }
    public abstract makeNoise(): void;
    public printName(): void {
        console.log(` tên động vật :${this.name}`)
    }

}
class Cat extends Animal {
    public override  makeNoise(): void {
        console.log(" meo meo");
    }
}
class Dog extends Animal {
    public override  makeNoise(): void {
        console.log(" gâu gâu ")
    }
}
const mycat = new Cat("Mimi");
mycat.printName();
mycat.makeNoise();
const mydog = new Dog("Bobby");
mydog.printName();
mydog.makeNoise();
