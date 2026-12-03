const { has8digits } = require("./PasswordValidator");
const { hasUppercaseLetter } = require("./PasswordValidator");
const { hasLowercaseLetter } = require("./PasswordValidator");
const { hasNumber } = require("./PasswordValidator");
const { hasSpecialCharacter } = require("./PasswordValidator");
const { hasWhitespace } = require("./PasswordValidator");

describe("has8digits()", () => {
    test("Powinna zwrócić true", () => {
        expect(has8digits("haslomaslo")).toBe(true);
    });
    test("Powinna zwrócić false", () => {
        expect(has8digits("sdf")).toBe(false);
    });
});

describe("hasUppercaseLetter()", () => {
    test("Powinna zwrócić true", () => {
        expect(hasUppercaseLetter("Haslomaslo")).toBe(true);
    });
    test("Powinna zwrócić false", () => {
        expect(hasUppercaseLetter("sdf")).toBe(false);
    });
});

describe("hasLowercaseLetter()", () => {
    test("Powinna zwrócić true", () => {
        expect(hasLowercaseLetter("Haslomaslo")).toBe(true);
    });
    test("Powinna zwrócić false", () => {
        expect(hasLowercaseLetter("SDF")).toBe(false);
    });
});

describe("hasNumber()", () => {
    test("Powinna zwrócić true", () => {
        expect(hasNumber("Haslomaslo123")).toBe(true);
    });
    test("Powinna zwrócić false", () => {
        expect(hasNumber("SDF")).toBe(false);
    });
});

describe("hasSpecialCharacter()", () => {
    test("Powinna zwrócić true", () => {
        expect(hasSpecialCharacter("Haslomaslo123@")).toBe(true);
    });
    test("Powinna zwrócić false", () => {
        expect(hasSpecialCharacter("SDF")).toBe(false);
    });
});

describe("hasWhitespace()", () => {
    test("Powinna zwrócić true", () => {
        expect(hasWhitespace("sdf ")).toBe(true);
    });
    test("Powinna zwrócić true", () => {
        expect(hasWhitespace("s  df")).toBe(true);
    });
    test("Powinna zwrócić true", () => {
        expect(hasWhitespace("s df")).toBe(true);
    });
    test("Powinna zwrócić false", () => {
        expect(hasWhitespace("Haslomaslo123@")).toBe(false);
    });
});

const { isGoodPassword } = require("./PasswordValidator");

describe("isGoodPassword()", () => {
    test("Powinna zwrócić false", () => {
        expect(() => isGoodPassword("haslo"))
            .toThrow("Hasło musi mieć więcej niż 8 znaków");
    });
    test("Powinna zwrócić false", () => {
        expect(() => isGoodPassword("haslomaslo"))
            .toThrow("Hasło musi mieć dużą literę");
    });
    test("Powinna zwrócić false", () => {
        expect(() => isGoodPassword("HASLOMASLO"))
            .toThrow("Hasło musi mieć małą literę");
    });
    test("Powinna zwrócić false", () => {
        expect(() => isGoodPassword("Haslomaslo"))
            .toThrow("Hasło musi mieć liczbę");
        
    });
    test("Powinna zwrócić false", () => {
        expect(() => isGoodPassword("Haslomaslo123"))
            .toThrow("Hasło musi mieć znak specjalny");
    });
    test("Powinna zwrócić false", () => {
        expect(() => isGoodPassword("Has  lomaslo123@"))
            .toThrow("Hasło nie może mieć białych znaków");
    });
    test("Powinna zwrócić true", () => {
        expect(isGoodPassword("Haslomaslo123@")).toBe(true);
    });
});