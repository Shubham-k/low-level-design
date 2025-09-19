# Classes & Objects (brief)

- **Class**: blueprint for objects (properties + methods).
- **Object**: runtime instance of a class.

### Access modifiers

- `public` — accessible anywhere (default)
- `private` — accessible only inside the class
- `protected` — accessible inside the class and subclasses

### Example

```ts
class Car {
  // properties (variables inside a class)
  public brand: string; // accessible anywhere
  protected model: string; // accessible in subclasses
  private mileage: number; // accessible only inside Car

  // constructor (special method to initialize properties)
  constructor(brand: string, model: string, mileage = 0) {
    this.brand = brand;
    this.model = model;
    this.mileage = mileage;
  }

  // method (function inside a class)
  drive(km: number) {
    this.mileage += km;
    console.log(`${this.brand} ${this.model} drove ${km}km`);
  }

  // method (function inside a class)
  getMileage(): number {
    return this.mileage;
  }
}

class ElectricCar extends Car {
  charge() {
    // can access protected model but not private mileage
    console.log(`${this.brand} ${this.model} is charging`);
  }
}

// Usage
const tesla = new ElectricCar("Tesla", "Model 3");
tesla.drive(50);
console.log("Mileage:", tesla.getMileage());
tesla.charge();
```
