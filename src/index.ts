import express from 'express';
import mongoose from 'mongoose';
import { contatoRouter } from './routes/contatoRoutes';
import { middlewareErrors } from './errors/404';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', contatoRouter);
if(!process.env.MONGO_URI) {
  console.error('MONGO_URI não está definida. Por favor, defina a variável de ambiente MONGO_URI no arquivo .env');
  process.exit(1);
} 
app.use(middlewareErrors);

mongoose.connect(process.env.MONGO_URI);

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
  console.log('Conectado ao MongoDB');
  app.listen(PORT, () => {
  console.log(`Servidor está rodando na porta ${PORT}`);
});
});

export default app;