const testar = require('./funcoes');

test("Obter Nome", function(){
    const teste1 = testar.obterNome()
    expect(teste1).toBe("Ana");
})

test("Somar", function(){
    const teste2 = testar.somar()
    expect(teste2).toBe(8)
})

test("multiplicar()", function(){
    const teste3 = testar.multiplicar()
    expect(teste3).toBe(8)
})

test("Dividir", function(){
    const teste4 = testar.dividir()
    expect(teste4).toBe(5)
})

test("Idade", function(){
    const teste5 = testar.obterIdade()
    expect(teste5).toBe(20)
})
