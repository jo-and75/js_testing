import { capitalize } from "../src/capitalize";

describe('capitalize', ()=>{ 

    test('returns string with capitalized first letter', ()=> { 
        expect(capitalize('alpha')).toBe('Alpha');
    });

    test('returns only first word capitalized', ()=>{ 
        expect(capitalize('hello world')).toBe('Hello world');
    });

    test('returns single letter capitalized', ()=>{ 
        expect(capitalize('a')).toBe('A');
    }); 

    test('returns unchanged capitalized string', ()=> { 
        expect(capitalize('HELLO')).toBe('HELLO');
    });

    test('returns empty string',()=>{ 
        expect(capitalize('')).toBe('');
    });

    test('returns unchanged lowercase string',()=>{ 
        expect(capitalize(' anala')).toBe(' anala');
    });

    test('returns unchanged string with non-letter start', ()=>{ 
        expect(capitalize('1abc')).toBe('1abc');
    });

});



