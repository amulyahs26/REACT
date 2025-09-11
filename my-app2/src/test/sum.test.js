const sum = require('./sum')

test('Testing sum to two numbers', ()=>{
    expect(sum(1,2)).toBe(5)
})