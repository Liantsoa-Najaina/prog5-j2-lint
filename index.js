class Wallet {
    constructor(color, size, balance, fabric, isOpen, isLost) {
        this._color = color;
        this._size = size;
        this._balance = balance;
        this._fabric = fabric;
        this._isOpen = isOpen;
        this._isLost = isLost;
    }

    get color() {
        return this._color;
    }

    set color(value) {
        this._color = value;
    }

    get size() {
        return this._size;
    }

    set size(value) {
        this._size = value;
    }

    get balance() {
        return this._balance;
    }

    set balance(value) {
        this._balance = value;
    }

    get fabric() {
        return this._fabric;
    }

    set fabric(value) {
        this._fabric = value;
    }

    get isOpen() {
        return this._isOpen;
    }

    set isOpen(value) {
        this._isOpen = value;
    }

    get isLost() {
        return this._isLost;
    }

    set isLost(value) {
        this._isLost = value;
    }

    // Methods
    addMoney(value) {
        this._balance += value;
    }

    withdrawMoney(value) {
        this._balance -= value;
    }

    checkBalance() {
        this.openWallet();
        const actualBalance = this._balance;
        this.closeWallet();
        return actualBalance;
    }

    openWallet() {
        this._isOpen = true;
    }

    closeWallet() {
        this._isOpen = false;
    }
}

