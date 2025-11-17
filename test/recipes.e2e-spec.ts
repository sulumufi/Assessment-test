import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Recipes E2E', () => {
  let app: INestApplication;
  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterAll(async () => { await app.close(); });

  it('GET /health', async () => {
    await request(app.getHttpServer()).get('/health').expect(200);
  });

  it('rejects missing API key', async () => {
    await request(app.getHttpServer()).get('/recipes/1/cheapest').expect(401);
  });

  it.todo('returns cheapest config when API key provided');
});
