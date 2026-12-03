class BankAccount{
    owner;
    balance;
    accountNumber;

    constructor(ow, accNum, bal = 0 ){
        ow.trim();
        accNum.trim();
        if(typeof ow !== 'string' || ow == ""){
            throw new Error();
        }else if(typeof ow !== 'string' || accNum == ""){
            throw new Error();
        }else if(typeof ow !== 'number' || isNaN(bal) || bal < 0){
            throw new Error();
        }else{
            this.owner = ow;
            this.balance = bal;
            this.accountNumber = accNum;
        }
    }

    deposit(ammount){
        if(isNaN(ammount) || ammount <= 0){
            throw new Error("Nieprawidłowa kwota wpłaty");
        }else{
            this.balance += ammount;
            return this.balance;
        }
    }

    withdraw(ammount){
        if(isNaN(ammount) || ammount <= 0){
            throw new Error("Nieprawidłowa kwota wpłaty");
        }else if(this.balance < ammount){
            throw new Error("Niewystarczające środki na koncie.");
        }else{
            this.balance -= ammount;
            return this.balance;
        }
    }

    getBalance(){
        return this.balance;
    }
}