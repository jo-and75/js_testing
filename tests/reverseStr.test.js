import { revStr } from "../src/reverseStr";

describe('reverseString',()=>{ 

    test('returns reversed string',()=>{ 
        expect(revStr("hello")).toBe("olleh");
    });

    test('returns single character', ()=>{ 
        expect(revStr("a")).toBe("a");
    });

    test('returns empty string',()=>{ 
        expect(revStr("")).toBe("");
    }); 

    test('returns unchanged palindrome',()=>{
        expect(revStr("racecar")).toBe("racecar");
    });

    test('returns reversed digits',()=>{ 
        expect(revStr("123")).toBe("321");
    });

    test('returns reversed string with whitespace',()=>{ 
        expect(revStr("abc ")).toBe(" cba");
    });

    test('returns reversed string with multiple words',()=>{ 
        expect(revStr("Hello World")).toBe("dlroW olleH");
    });
});