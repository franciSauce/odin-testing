const caesarCipher = (string, shift) => {
    const normalizedShift = (shift % 26 +26) % 26;
    let result = "";

    for (let i = 0; i < string.length; i++) {
        const char = string[i];
        const charCode = char.charCodeAt(0);

        let startCode;
        
        if (charCode >= 97 && charCode <= 122) {
            startCode = 97; // Check for lowercase letters (a-z)
        } else if (charCode >= 65 && charCode <= 90) {
            startCode = 65; // Check for uppercase letters (A-Z)
        } else {
            result += char;
            continue;// Non-alphabetic characters remain unchanged
        }

        const originalPosition = charCode - startCode;
        const newPosition = (originalPosition + normalizedShift) % 26;
        const newCharCode = newPosition + startCode;

        result += String.fromCharCode(newCharCode);
    }
    return result;
};

module.exports = caesarCipher;