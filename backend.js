let express = require('express') // dando require na biblioteca do express
let site = express() // guardando a biblioteca do express em uma variavel 
site.use(express.json())
site.use(express.static(__dirname))
const {Sequelize, DataTypes, where} = require('sequelize') // dando require em sequelize e puxando datatypes pra fazer models
// pra facilitar a comunicação com MYSQL

const db = new Sequelize('ControleFinanceiro','node_app','Teste12345',{
host:'localhost',
dialect:"mysql"
})

db.authenticate().then(function(){ // Serve para verificar se a conexão com o sequelize e MYSQL está estabelecida
console.log("Conectado com sucesso")
}).catch(function(erro){
console.log("Erro ao se conectar" + erro)           
})

const postagem = db.define('postagens',{ // Tabela do models
descricao: {type: DataTypes.STRING,
},
tipodetransac: {type: DataTypes.STRING,
},
Valor: {type: DataTypes.DECIMAL(10,2),
}
})
postagem.sync() // CRIA a tabela postagem no MYSQL
site.get("/api/transacoesreq",function(req,res){
console.log(req.url)
postagem.findAll().then(function(resultado){
res.json(resultado)
}).catch(function(erro){
console.log("A rota de entrega das transações recuperadas falhou"+ erro)
})
})
site.get("/api/status", function(req,res){ // Endpoint de verificação 
console.log(req.url)
res.json({
"mensagem":"A minha API está funcionando"
})
})

site.post("/api/transacoes", function(req,res){ //Rota de cadastro das transacoes POST *O Fetch ja está no front end
console.log(req.body)
postagem.create({ // insere novos registros na tabela criada pelo MODELS
descricao:req.body.DESC,
tipodetransac:req.body.TIPO,
Valor:req.body.Valor
}).then(function(registroCriado){
res.status(201).json({
mensagem:"Registro criado" + registroCriado,
dados:"Dados recebidos"
})
}).catch(function(erro){
console.log("A inserção da nova transação falhou")
res.status(500).json({
erro:"Falha a exibir a transacao" + erro
})
})
})
site.get("/", function(req,res){ // API de importação do HTML
res.sendFile(__dirname + "/index.html")
console.log(req.url)
})
site.get("/api/filtropositiva",function(req,res){ // GET DAS TRANSAÇÕES POSITIVAS
console.log(req.url)
postagem.findAll({
where:{
tipodetransac:'entrada'
}
}).then(function(resultado){
res.json({
result:resultado
})
console.log(resultado)
console.log("A consulta de filtro de positivas funcionou")
}).catch(function(erro){
console.log("A consulta ao filtro positivas no banco de dados falhou"+ erro)
})
})
site.get("/api/negativas",function(req,res){ // GET das transações negativas
console.log(req.url)
postagem.findAll({ // FILTRA TODAS AS POSTAGENS DAS DESPESAS
where:{
tipodetransac:'saida'
}
}).then(function(resultado){
console.log("Filtragem das negativas feita com sucesso")
console.log(resultado)
res.json({
result:resultado
})
}).catch(function(erro){
console.log("A filtragem das negativas deu errado"+ erro)
})
})
site.get("/api/total",function(req,res){ // GET das transações totais 
console.log(req.url)
postagem.findAll().then(function(resultado){ // FILTRA TODAS AS POSTAGENS DAS DESPESAS/ENTRADAS
console.log("Filtragem de todas feita com sucesso")
console.log(resultado)
res.json({
result:resultado
})
}).catch(function(erro){
console.log("Erro na filtragem de Todas as transações"+ erro)
})
})
site.delete(`/api/exclusao/:id`,function(req,res){ // CRIANDO A EXCLUSAO DA TRANSACAO
console.log(req.params.id) // recebe o id que o front end enviou ao back end
postagem.destroy({ // postagem destroy remove o registro do banco 
where:{ // where localiza qual registro ele vai excluir pelo
id:req.params.id
}
}).then(function(){
res.json({
id:req.params.id,
excluida:true
})
}).catch(function(erro){
console.log(`erro na exclusão da transacao`+ erro)
})
})
// Criando a rota de edição de despesas no back end
site.put(`/api/atualizar/:id`,function(req,res){ // Criação da rota pra atualizar as transações
console.log(req.params.id)
postagem.update(
{
descricao:req.body.DESC,
Valor:req.body.Valor,
tipodetransac:req.body.TIPO
}, 
{
where:{
id:req.params.id
}
}
).then(function(resposta){
res.json({
mensagem:"Transacao atualizada",
resultado:resultado
})
}).catch(function(erro){
console.log("Erro ao atualizar"+ erro)
res.status(500).json({
erro:"Houve falha ao atualizar a transação"
})
})
})
site.listen(3000, function(){ //Criando o servidor
console.log("Servidor aberto e sendo executado na porta 3000")
})    