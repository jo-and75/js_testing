import { capitalize } from "./capitalize";

test('capitalize A', ()=> { 
    expect(capitalize('alpha')).toBe('Alpha');
});

test('capitalize c', ()=> { 
    expect(capitalize('cHARLIE')).toBe('CHARLIE');
});

test('two words', ()=>{ 
    expect(capitalize('hello world')).toBe('Hello World');
});

test('single letter', ()=>{ 
    expect(capitalize('a')).toBe('A');
}); 

test('capital leters', ()=> { 
    expect(capitalize('HELLO')).toBe('HELLO');
});

test('empty string',()=>{ 
    expect(capitalize('')).toBe('');
});

test('empty start',()=>{ 
    expect(capitalize(' anala')).toBe(' anala');
})

test('non-letter start', ()=>{ 
    expect(capitalize('1abc')).toBe('1abc');
})


