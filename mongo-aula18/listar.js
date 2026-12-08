
import { MongoClient } from 'mongodb';

const cliente = new MongoClient(process.env.MONGODB_URI);

try {
  await cliente.connect();

  console.log('Conectado ao MongoDB');

  const produtos = cliente.db('loja').collection('produtos');
  await produtos.insertOne({
  nome: 'Trena',
  preco: 25.90,
  categoria: 'Ferramentas'
});

console.log('Produto inserido com sucesso!');

  console.log(await produtos.find().toArray());

} catch (erro) {
  console.error('Erro ao conectar:', erro);
} finally {
  await cliente.close();
}
