import { caesarShift } from "../src/caesarCipher";

describe('caesar Cipher',()=>{ 

    test('handles shift from z',()=>{ 
        expect(caesarShift('xyz',3)).toBe('abc');
    }); 

    test('shift and preserves case',()=>{ 
        expect(caesarShift('HeLLo',3)).toBe('KhOOr');
    });

    test('shifts string with punctuation',()=>{ 
        expect(caesarShift('Hello, World!',3)).toBe('Khoor, Zruog!');
    });

    test('shifts larger than 26',()=>{ 
        expect(caesarShift('abc',29)).toBe('def');
    });

    test('shifts an empty string',()=>{ 
        expect(caesarShift('')).toBe('')
    });

});