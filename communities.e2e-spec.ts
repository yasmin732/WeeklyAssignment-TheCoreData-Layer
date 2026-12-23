import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request = require('supertest');
import { AppModule } from '../src/app.module';

describe('Umoja API (e2e)', () => {
  let app: INestApplication;
  let userId: string;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true, forbidNonWhitelisted: true, transform: true,
    }));
    await app.init();

    const user = await request(app.getHttpServer()).post('/api/users').send({
      fullName: 'Test Learner',
      email: `learner-${Date.now()}@example.com`,
      profile: { firstName: 'Test' },
      skills: ['TypeScript'],
    }).expect(201);
    userId = user.body._id;
  });

  afterAll(async () => app.close());

  it('creates and retrieves a user', async () => {
    await request(app.getHttpServer()).get(`/api/users/${userId}`).expect(200);
  });

  it('creates a community and assigns its creator as admin', async () => {
    const created = await request(app.getHttpServer()).post('/api/communities').send({
      name: 'Dadaab Developers',
      description: 'A software learning community.',
      type: 'professional',
      userId,
    }).expect(201);

    expect(created.body.slug).toBe('dadaab-developers');
    expect(created.body.createdBy).toBe(userId);

    const members = await request(app.getHttpServer())
      .post(`/api/communities/${created.body._id}/members`)
      .send({ userId })
      .expect(409); // creator already has a membership
    expect(members.status).toBe(409);
  });

  it('rejects malformed MongoDB ids with 400', async () => {
    await request(app.getHttpServer()).get('/api/users/not-an-object-id').expect(400);
  });
});
