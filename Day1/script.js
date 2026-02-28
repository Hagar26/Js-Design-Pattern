// 1) Factory Pattern 
console.log("==============task1==================");
class Student {
    constructor(name) {
        this.name = name;
    }

    getDetails() {
        return `${this.name} is a ${this.type} student`;
    }
}

class RegularStudent extends Student {
    constructor(name) {
        super(name);
        this.type = "Regular";
    }
}

class OnlineStudent extends Student {
    constructor(name) {
        super(name);
        this.type = "Online";
    }
}

class ExternalStudent extends Student {
    constructor(name) {
        super(name);
        this.type = "External";
    }
}

// Factory
class StudentFactory {
    static create(type, name) {
        const types = {
            regular: RegularStudent,
            online: OnlineStudent,
            external: ExternalStudent,
        };

        const StudentClass = types[type];
        if (!StudentClass) throw new Error("Invalid student type");

        return new StudentClass(name);
    }
}

const s1 = StudentFactory.create("regular", "Hagar");
console.log(s1.getDetails());

// 2) Singleton Pattern 
console.log("==============task2==================");

class Counter {
  static instance;

  constructor() {
    if (Counter.instance) {
      return Counter.instance;
    }

    this.count = 0;
    Counter.instance = this;
  }

  increment() {
    this.count++;
  }

  get value() {
    return this.count;
  }
}

const c1 = new Counter();
const c2 = new Counter();
const c3 = new Counter();

c1.increment();
c2.increment();
c3.increment();

console.log(c1.value); 
console.log(c3 === c2); 


// 3) Prototype Pattern
console.log("==============task3==================");

class Document {
    constructor({ header, footer, pages, text }) {
        this.header = header;
        this.footer = footer;
        this.pages = pages;
        this.text = text;
    }

    clone() {
        return new Document({ ...this }); //using spread operator to copy the properties
    }
}

const document1 = new Document({
    header: "the first day of Js Design pattern",
    footer: "The end of fisrt day",
    pages: 5,
    text: "Main content",
});
const copy = document1.clone();
console.log(copy);

//4) Builder Pattern
console.log("==============task4==================");
class Pizza {
  #size;
  #ingredients = [];

  constructor(size) {
    this.#size = size;
  }

  addIngredient(ingredient) {
    this.#ingredients.push(ingredient);
  }

  getPizza() {
    return {
      size: this.#size,
      ingredients: [...this.#ingredients],
    };
  }
}

class PizzaBuilder {
  #pizza;

  constructor(size) {
    this.#pizza = new Pizza(size);
  }

  build() {
    return this.#pizza.getPizza();
  }
}

const pizza = new PizzaBuilder("Large").build();
console.log(pizza);
