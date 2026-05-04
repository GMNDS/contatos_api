import express ,{ type Request, type Response, type RequestHandler, type NextFunction } from 'express';
import Contato from '../models/contato';

const router = express.Router();

router.get('/contatos', async (req: Request, res: Response) => {
    try {
        const contatos = await Contato.find();
        res.json(contatos);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar contatos' });

    }
});

router.get('/contatos/:id', async (req: Request, res: Response) => {
    try {
        
        res.json(res.locals.contato);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar contato' });

    }
});

router.post('/contatos', async (req: Request, res: Response) => {
    const {nome, email, telefone, endereco, foto} = req.body;
    const contato = new Contato({
        nome,
        email,
        telefone,
        endereco,
        foto
    });
    try {
        const newContato = await contato.save();
        res.status(201).json(newContato);
    } catch (error) {
        res.status(400).json({ message: 'Erro ao criar contato' });
    }
});

router.put('/contatos/:id', getContato, async (req: Request, res: Response) => {

    const { nome, email, telefone, endereco, foto } = req.body;
    const updatedBody = {
        nome: nome ? nome : res.locals.contato.nome,
        email: email ? email : res.locals.contato.email,
        telefone: telefone ? telefone : res.locals.contato.telefone,
        endereco: endereco ? endereco : res.locals.contato.endereco,
        foto: foto ? foto : res.locals.contato.foto
    }

    try {
        const updatedContato = await res.locals.contato.updateOne(updatedBody);
        res.json(updatedContato);
    } catch (error) {
        res.status(400).json({ message: 'Erro ao atualizar contato' });

    }

});

router.delete('/contatos/:id', getContato, async (req: Request, res: Response) => {
    try {
        await res.locals.contato.deleteOne();
        res.json({ message: 'Contato deletado' });        
    } catch (error) {
        res.status(500).json({ message: 'Erro ao deletar contato' });

    }

});

async function getContato(req: Request, res: Response, next: NextFunction) {
    try {
        const contato = await Contato.findById(req.params.id);
        if (contato == null) {
            return res.status(404).json({ message: 'Contato não encontrado' });
        }
        res.locals.contato = contato;
        next();
    } catch (error) {
        return res.status(500).json({ message: 'Erro ao buscar contato' });

    }
}

export {router as contatoRouter};