import { type Request, type Response, type RequestHandler, type NextFunction } from 'express';


export const middlewareErrors: RequestHandler = (req: Request, res: Response) => {
    res.status(404).json({
        status: 'error',
        message: 'Rota não encontrada'
    });
};