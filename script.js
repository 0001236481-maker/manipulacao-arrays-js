//1.1: fila do banco
const filaAtendimento = ["Mariana","Felipe","Larissa"];
filaAtendimento.push("Rodrigo");
console.log(filaAtendimento)


const atendido = filaAtendimento.shift()
console.log(atendido)


console.log("Cliente atendido:", atendido);
console.log("Fila restante:", filaAtendimento);
//1.2:pilha de tarefas 
const tarefas = ["Lavar louça","EstudarJS"]
tarefas.unshift("Responder e-mails urgentes")
console.log(tarefas)


const tarefasFeitas = tarefas.pop()
console.log(tarefasFeitas)

console.log(tarefas.length)
//1.3:lista vip

const listaVip = ["lucas", "Carrascal", "Samuel lino", "Pedro"]
console.log(listaVip.includes("lucas"));
console.log(listaVip.includes("Beatriz"));

//2.1:disparador de Emails 

const emails = ["carlosEmail", "anaEmail", "pedroEmail", "pulgarEmail"];
console.log(emails)

emails.forEach((emails) => {
    console.log(`Enviando comunicado para: ${emails}`);
});

//2.2 reajuste salarial 

const salários = [2200, 3100, 1850, 4500]
console.log(salários)

const novosSalarios = salários.map(salario => salario * 1.10);
console.log(novosSalarios)

//2.3 crachas em caixa alta

const nomes = ["carlos", "ana", "pedro"]
console.log(nomes)

const nomeMaior = nomes.map(nome => nome.toUpperCase());
console.log(nomeMaior)

//3.1:notas de corte 

const notasEscolareres = [5.5, 8.0, 4.0, 9.5, 6.5, 7.0]
console.log(notasEscolareres)


const aprovados = notasEscolareres.filter(notas => notas >= 7 );
console.log(aprovados);

//3.2:busca de administrador 
const cargos = ["estudante","monitor", "coordenador","professor"]
console.log(cargos)

const posicaoAdmin = cargos.find((c) => c.length > 9);
console.log(posicaoAdmin);


//3.3:posiçao de inventario
const produtos = ["Monitor", "Teclado", "Mouse Gamer", "Headset"];
console.log(produtos)

const indice = produtos.findIndex((p) => p === "Mouse Gamer");
console.log(indice);
