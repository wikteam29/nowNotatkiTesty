function has8digits(haslo){
    if(haslo.length >= 8){
        return true;
    }
    return false;
}

function hasUppercaseLetter(haslo){
    for(let i=0;i<haslo.length;i++){
        if(haslo[i] === haslo[i].toUpperCase() && haslo[i] !== haslo[i].toLowerCase()){
            return true
        }
    }
    return false;
}

function hasLowercaseLetter(haslo){
    for(let i=0;i<haslo.length;i++){
        if(haslo[i] === haslo[i].toLowerCase() && haslo[i] !== haslo[i].toUpperCase()){
            return true
        }
    }
    return false;
}

function hasNumber(haslo){
    for(let i=0;i<haslo.length;i++){
        if(!isNaN(haslo[i])){
            return true
        }
    }
    return false;
}

function hasSpecialCharacter(haslo){
    const specialChars = /[^\p{L}\p{N}\s]/gu;
    if(specialChars.test(haslo)){
        return true;
    }
    return false
}

function hasWhitespace(haslo){
    for(let i=0;i<haslo.length;i++){
        if(haslo[i].trim() == ""){
            return true
        }
    }
    return false;
}

function isGoodPassword(haslo){
    if(!has8digits(haslo)){
        throw new Error("Hasło musi mieć więcej niż 8 znaków");
    }else if(!hasUppercaseLetter(haslo)){
        throw new Error("Hasło musi mieć dużą literę");
    }else if(!hasLowercaseLetter(haslo)){
        throw new Error("Hasło musi mieć małą literę");
    }else if(!hasNumber(haslo)){
        throw new Error("Hasło musi mieć liczbę");
    }else if(!hasSpecialCharacter(haslo)){
        throw new Error("Hasło musi mieć znak specjalny");
    }else if(hasWhitespace(haslo)){
        throw new Error("Hasło nie może mieć białych znaków");
    }
    return true;
}

module.exports = {has8digits, hasUppercaseLetter, hasLowercaseLetter, hasNumber, hasSpecialCharacter, hasWhitespace, isGoodPassword};