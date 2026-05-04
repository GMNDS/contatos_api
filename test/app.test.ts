import { describe, expect, it } from '@jest/globals';
import request from 'supertest';
import express from 'express';
import { contatoRouter } from '../src/routes/contatoRoutes';
import app from '../src/index';

app.use(express.json());
app.use('/api', contatoRouter);

describe('Testes de Rotas de Contatos', () => {
  it('Deve listar todos os contatos (GET /api/contatos)', async () => {
    const response = await request(app).get('/api/contatos');
    expect(response.statusCode).toEqual(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  it('Deve criar um novo contato com campos válidos (POST /api/contatos)', async () => {
    const newContact = {
      nome: 'John Doe',
      email: 'johndoe@example.com',
      telefone: '123-456-7890',
      endereco: '123 Main St',
      foto: 'john.jpg',
    };

    const response = await request(app)
      .post('/api/contatos')
      .send(newContact);

    expect(response.statusCode).toEqual(201);
    expect(response.body).toHaveProperty('_id');
  });

  it('Deve retornar erro ao criar um novo contato com campos inválidos (POST /api/contatos)', async () => {
    const invalidContact = {
      telefone: '123-456-7890',
      endereco: '123 Main St',
      foto: 'john.jpg',
    };

    const response = await request(app)
      .post('/api/contatos')
      .send(invalidContact);

    expect(response.statusCode).toEqual(400);
    expect(response.body).toHaveProperty('message');
  });

  it('Deve retornar erro ao acessar uma rota inexistente (GET /rota-inexistente)', async () => {
    const response = await request(app).get('/rota-inexistente');
    expect(response.statusCode).toEqual(404);
  });
});