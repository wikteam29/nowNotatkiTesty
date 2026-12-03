// const { calculateDiscount } = require("./calculator");

// describe("calculateDiscount()", () => {
//  test("powinien obliczyć rabat 10%", () => {
//  expect(calculateDiscount(100, 10)).toBe(90);
//  });
//  test("powinien obliczyć rabat 50%", () => {
//  expect(calculateDiscount(200, 50)).toBe(100);
//  });
//  test("rabat 0% powinien pozostawić cenę bez zmian", () => {
//  expect(calculateDiscount(150, 0)).toBe(150);
//  });
//  test("rabat 100% powinien dać cenę zero", () => {
//  expect(calculateDiscount(150, 100)).toBe(0);
//  });
//  test("powinien zaokrąglać wynik do dwóch miejsc", () => {
//  expect(calculateDiscount(19.99, 10)).toBe(17.99);
//  });
//  test("nie powinien akceptować ujemnej ceny", () => {
//  expect(() => calculateDiscount(-100, 10))
//  .toThrow("Cena nie może być ujemna.");
//  });
//  test("nie powinien akceptować rabatu większego niż 100%", () => {
//  expect(() => calculateDiscount(100, 150))
//  .toThrow("Rabat musi być z zakresu 0-100.");
//  });
//  test("nie powinien akceptować ujemnego rabatu", () => {
//  expect(() => calculateDiscount(100, -10))
//  .toThrow("Rabat musi być z zakresu 0-100.");
//  });
//  test("nie powinien akceptować tekstu jako ceny", () => {
//  expect(() => calculateDiscount("100", 10))
//  .toThrow("Cena musi być liczbą.");
//  });
//  test("nie powinien akceptować wartości NaN", () => {
//  expect(() => calculateDiscount(NaN, 10))
//  .toThrow("Cena musi być liczbą.");
//  });
//  test("powinien obliczyć rabat 25%", () => {
//  expect(calculateDiscount(80, 25)).toBe(60);
//  });
//  test("powinien naliczyć się rabat studencki 20%", () => {
//  expect(calculateDiscount(100, "STUDENT20")).toBe(80);
//  });
// });

// const { calculateVAT } = require("./calculator");

// describe("calculateVAT()", () => {
//     test("powinien obliczyć rabat 10%", () => {
//     expect(calculateVAT(100)).toBe(23);
//     });
// });

// test.each([
//   [10, 2.30],
//   [100, 23.00],
//   [0, 0.00]
// ])('Powinno zwrócić 0.23 podanej wartosc', 
//   (price, expectedVAT) => {
//     expect(calculateVAT(price)).toBe(expectedVAT);
//   }
// );

const { calculateBMI } = require("./calculator");
describe("calculateBMI()", () => {
    test("powinien obliczyć BMI dla 1.80m wzrostu i 85kg", () => {
      expect(calculateBMI(1.80, 85)).toBe(85/(1.80*1.80));
    });
});

test.each([
  [1.75, 75],
  [1.60, 80],
  [1.9, 89]
])('Powinno zwrócić BMI podanych wartosci', 
  (height, mass) => {
    expect(calculateBMI(height, mass)).toBe(mass/(height*height));
  }
);