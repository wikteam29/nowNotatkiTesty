const BankAccount = require("./BankAccount.js");

describe("BankAccount", () => {
  let account;

  beforeEach(() => {
    account = new BankAccount("Jan Kowalski", "1234567890", 500);
  });

  describe("constructor()", () => {
    test("powinien poprawnie utworzyć konto z saldem początkowym", () => {
      expect(account.owner).toBe("Jan Kowalski");
      expect(account.accountNumber).toBe("1234567890");
      expect(account.balance).toBe(500);
    });

    test("powinien utworzyć konto z domyślnym saldem 0, gdy nie podano salda", () => {
      const defaultAccount = new BankAccount("Anna Nowak", "0987654321");
      expect(defaultAccount.balance).toBe(0);
    });

    test("powinien odrzucić ujemne saldo początkowe", () => {
      expect(() => new BankAccount("Jan Kowalski", "1234567890", -100))
        .toThrow("Saldo początkowe nie może być ujemne.");
    });
  });

  describe("deposit()", () => {
    test("powinien poprawnie wpłacić pieniądze na konto", () => {
      expect(account.deposit(250)).toBe(750);
    });

    test("powinien poprawnie zsumować kilka kolejnych wpłat", () => {
      account.deposit(100);
      account.deposit(50);
      expect(account.deposit(25)).toBe(675);
    });

    test("powinien odrzucić wpłatę kwoty ujemnej lub równej zero", () => {
      expect(() => account.deposit(0)).toThrow("Nieprawidłowa kwota wpłaty.");
      expect(() => account.deposit(-50)).toThrow("Nieprawidłowa kwota wpłaty.");
    });
  });

  describe("withdraw()", () => {
    test("powinien poprawnie wypłacić pieniądze z konta", () => {
      expect(account.withdraw(200)).toBe(300);
    });

    test("powinien pozwolić na wypłatę całego dostępnego salda", () => {
      expect(account.withdraw(500)).toBe(0);
    });

    test("powinien odrzucić próbę wypłaty kwoty większej niż dostępne saldo", () => {
      expect(() => account.withdraw(501))
        .toThrow("Niewystarczające środki na koncie.");
    });

    test("powinien odrzucić wypłatę kwoty ujemnej lub równej zero", () => {
      expect(() => account.withdraw(0)).toThrow("Nieprawidłowa kwota wypłaty.");
      expect(() => account.withdraw(-10)).toThrow("Nieprawidłowa kwota wypłaty.");
    });
  });

  describe("getBalance() i operacje złożone", () => {
    test("powinien poprawnie zwracać aktualne saldo przez getBalance()", () => {
      expect(account.getBalance()).toBe(500);
    });

    test("powinien zachować poprawne saldo po wykonaniu kilku wpłat i wypłat", () => {
      account.deposit(200);
      account.withdraw(150);
      account.deposit(50);
      account.withdraw(300);
      expect(account.getBalance()).toBe(300);
    });
  });
});