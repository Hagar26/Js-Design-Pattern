console.log("=============task1===================");
//Decorator pattern 
class Teacher {
    constructor(name){
        this.name = name ;
    }
    getDetails(){
        return `The Teacher Name Is: ${this.name}`
    }
}
// Decorator class
class TeacherDecorator {
    constructor(teacher){
        this.teacher =teacher
    }
    getDetails (){
        return this.teacher.getDetails();
    }
}

class SalaryDecorator extends TeacherDecorator {
    constructor(salary , teacher){
        super(teacher);
        this.salary = salary ;
    }
    getDetails (){
        return `${super.getDetails()} , Salary: ${this.salary}`;
    }
}

class NationalityDecorator extends TeacherDecorator {
    constructor(nationality , teacher){
        super(teacher);
        this.nationality = nationality ;
    }
    getDetails (){
        return `${super.getDetails()} , Nationality: ${this.nationality}`;
    }
}

class StreetDecorator extends TeacherDecorator {
    constructor(street , teacher){
        super(teacher);
        this.street = street ;
    }
    getDetails (){
        return `${super.getDetails()} , Street: ${this.street}`;
    }
}
// Usage
let teacher = new Teacher("Hagar");
teacher = new SalaryDecorator(5000 ,teacher);
teacher = new NationalityDecorator("Egyptian" ,teacher);
teacher = new StreetDecorator("Cairo" ,teacher);
console.log(teacher.getDetails());

//////////////////////////////////////////////////////////////////////////////////////////

console.log("=============task2===================");
//Proxy Pattern
class Country {
    getCountries() {
        return ["Egypt", "USA", "Germany", "Japan"];
    }
}
class CountryProxy {
    constructor() {
        this.service = new Country();
        this.cache = null;
    }
    getCountries(){
    if (this.cache) {
        console.log("Returning from cache...");
        return this.cache;
    }
    this.cache = this.service.getCountries();
    return this.cache;
}
}
const proxy = new CountryProxy();
console.log(proxy.getCountries());

/////////////////////////////////////////////////////////////////////////////////////////////

console.log("=============task3===================");
//Bridge Pattern
class Device {
    increaseVolume(){}
    decreaseVolume(){}
}

class TV extends Device{
    increaseVolume(){
        console.log("TV Volume Increased");
    }
    decreaseVolume(){
        console.log("TV Volume Decreased");
    }
}

class Speaker extends Device {
    increaseVolume(){
        console.log("Speaker Volume Increased");
    }
    decreaseVolume(){
        console.log("Speaker Volume Decreased");
    }
}

class RemoteControl{
    constructor(device){
        this.device = device;
    }
    increase(){
       this.device.increaseVolume();
    }
    decrease(){
        this.device.decreaseVolume();
    }
}

class AdvancedControl extends RemoteControl {
   mute(){
    if(this.device.mute){
        this.device.mute();
    }else{
        console.log("Mute Is not Supported");
    }
   }
}
const tv = new TV();
const speaker = new Speaker();

const remote1 = new AdvancedControl(tv);
remote1.increase();
remote1.decrease();

const remote2 = new AdvancedControl(speaker);
remote2.mute();
/////////////////////////////////////////////////////////////////////////////////////

console.log("=============task4===================");
//Composite Pattern 
class BookComponent {
  getPages() {}
  show() {}
}

class Book extends BookComponent {
  constructor(name, pages) {
    super();
    this.name = name;
    this.pages = pages;
  }

  getPages() {
    return this.pages;
  }

  show() {
    console.log(`${this.name} - ${this.pages} pages`);
  }
}

// Composite
class Box extends BookComponent {
  constructor(name) {
    super();
    this.name = name;
    this.items = [];
  }

  add(item) {
    this.items.push(item);
  }

  getPages() {
    return this.items.reduce((total, item) => total + item.getPages(), 0);
  }

  show() {
    console.log(`Box: ${this.name}`);
    this.items.forEach(item => item.show());
  }
}

const book1 = new Book("JS", 200);
const book2 = new Book("Design Patterns", 300);

const box = new Box("My Library");
box.add(book1);
box.add(book2);

box.show();
console.log("Total Pages:", box.getPages());
/////////////////////////////////////////////////////////////////////////////////////////////

console.log("=============task5===================");
//Facade Pattern
class InventoryManager {
  checkStock(product) {
    console.log(`Checking stock for ${product}`);
    return true;
  }
}

class PaymentManager {
  processPayment(amount) {
    console.log(`Processing payment: ${amount}`);
    return true;
  }
}

class ShippingManager {
  shipProduct(product) {
    console.log(`Shipping ${product}`);
  }
}

// Facade
class OnlineStoreFacade {
  constructor() {
    this.inventory = new InventoryManager();
    this.payment = new PaymentManager();
    this.shipping = new ShippingManager();
  }

  placeOrder(product, amount) {
    if (this.inventory.checkStock(product)) {
      if (this.payment.processPayment(amount)) {
        this.shipping.shipProduct(product);
        console.log("Order completed successfully!");
      }
    }
  }
}

// Usage
const store = new OnlineStoreFacade();
store.placeOrder("Laptop", 1500);
/////////////////////////////////////////////////////////////////////////////////////////////////

console.log("=============task6===================");
//State Design Pattern

class TaskState {
  start(task) {}
  review(task) {}
  complete(task) {}
  getName() {}
}


class InProgressState extends TaskState {
  start(task) {
    console.log("Task already in progress.");
  }

  review(task) {
    console.log("Moving task to Ready For Review");
    task.setState(new ReadyForReviewState());
  }

  complete(task) {
    console.log("Cannot complete directly. Send to review first.");
  }

  getName() {
    return "STATE_IN_PROGRESS";
  }
}


class ReadyForReviewState extends TaskState {
  start(task) {
    console.log("Returning task to In Progress");
    task.setState(new InProgressState());
  }

  review(task) {
    console.log("Task already in review.");
  }

  complete(task) {
    console.log("Task approved. Moving to Done...");
    task.setState(new DoneState());
  }

  getName() {
    return "STATE_READY_FOR_REVIEW";
  }
}


class DoneState extends TaskState {
  start(task) {
    console.log("Task is completed. Cannot modify.");
  }

  review(task) {
    console.log("Task already completed.");
  }

  complete(task) {
    console.log("Task already done.");
  }

  getName() {
    return "STATE_DONE";
  }
}


class Task {
  constructor(name) {
    this.name = name;
    this.state = new InProgressState(); // default state
  }

  setState(state) {
    this.state = state;
  }

  start() {
    this.state.start(this);
  }

  review() {
    this.state.review(this);
  }

  complete() {
    this.state.complete(this);
  }

  getState() {
    return this.state.getName();
  }
}


const task1 = new Task("Build API");

console.log("Current State:", task1.getState());

task1.review();
console.log("Current State:", task1.getState());

task1.complete();
console.log("Current State:", task1.getState());

task1.start(); 


