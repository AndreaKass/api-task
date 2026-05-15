import { Router } from 'express';
import * as AC from '../controllers/auth.controller';
import { authLimiter } from '../middleware/rateLimiter';
import { z } from 'zod';
import { validateBody } from '../middleware/validate.middleware';

const authSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

export const authRouter = Router();

/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: andrea@gmail.com
 *               password:
 *                 type: string
 *                 minLength: 6
 *                 example: 123456
 *     responses:
 *       201:
 *         description: Usuario registrado correctamente
 */
authRouter.post(
  '/register',
  authLimiter,
  validateBody(authSchema),
  AC.register
);

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: andrea@gmail.com
 *               password:
 *                 type: string
 *                 minLength: 6
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Login exitoso
 */
authRouter.post(
  '/login',
  authLimiter,
  validateBody(authSchema),
  AC.login
);