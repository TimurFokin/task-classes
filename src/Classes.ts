export class Counter {
    // Поле счетчика типа number, по умолчанию 0
    counter: number;

    // Конструктор принимает начальное значение (по умолчанию 0)
    constructor(start: number = 0) {
        this.counter = start;
    }

    // Увеличивает на 1 и возвращает результат
    increment(): number {
        this.counter += 1;
        return this.counter;
    }

    // Уменьшает на 1 и возвращает результат
    decrement(): number {
        this.counter -= 1;
        return this.counter;
    }
}
