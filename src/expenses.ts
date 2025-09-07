//Clase que maneja mis gastos

//Definimos el tipo de moneda fija
type Currency = 'MXN' | 'USD';

//Interfaz para obtener un tipo de precio de acuerdo a la moneda (variable)
interface Price {
    number: number,
    currency: Currency
}

//Interfaz
interface ExpensesItem {
    id: number,
    tittle: string,
    //Tipo de dato que no existe
    cost: Price
}

interface IExpenses {
    expenses: ArrayList<ExpensesItem>,
    finalCurrency: Currency,
    add(item: ExpensesItem): boolean,
    get(index:number): ExpensesItem | null,
    getTotal(): string,
    remove(id: number): boolean
}

class ArrayList<T> {

    private items: T[];

    constructor() {
        this.items = [];
    }

    add(item: T) {
        this.items.push(item);
    }

    get(index: number): T | null {
        const item: T[] = this.items.filter((x: T, i: number) => {
            return i === index;
        });

        if (item.length === 0) {
            return null;
        } else {
            return item[0] === undefined ? null : item[0];
        }
    }

    createFrom(value: T[]): void {
        this.items = [...value];
    }

    getAll(): T[] {
        return this.items;
    }
}

class Expenses implements IExpenses {
    
    expenses: ArrayList<ExpensesItem>;
    finalCurrency: Currency;

    private count = 0;

    constructor(currency:Currency) {
        this.finalCurrency = currency;
        this.expenses = new ArrayList<ExpensesItem>;
    }

    add(item: ExpensesItem): boolean {
        
        item.id = this.count;
        this.count++;

        this.expenses.add(item);
        return true;
        // throw new Error("Method not implemented.");
    }

    get(index:number): ExpensesItem | null {
        return this.expenses.get(index)
        // throw new Error("Method not implemented.");
    }

    getItems():ExpensesItem[] {
        return this.expenses.getAll();
    }

    getTotal(): string {
        const total = this.getItems().reduce((acc, item) => {
            return acc += this.convertCurrency(item, this.finalCurrency);
        }, 0);
        return `${this.finalCurrency} $${total.toFixed(2).toString()}`;
        // throw new Error("Method not implemented.");
    }

    remove(id: number): boolean {
        throw new Error("Method not implemented.");
    }

    private convertCurrency(item:ExpensesItem, currency:Currency):number{
        switch (item.cost.currency) {
            case 'USD':
            switch (currency) {
                case 'MXN':
                    return item.cost.number *22;
                    break;
            
                default:
                    return item.cost.number;
            }    
            break;
        
           case 'MXN':
            switch (currency) {
                case 'USD':
                    return item.cost.number /22;
                    break;
            
                default:
                    return item.cost.number;
            }    
            break;

            default:
                return 0;
        }
    }



}