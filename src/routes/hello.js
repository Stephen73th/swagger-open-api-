import express from 'express';
const router = express.Router();

import { getHello } from '../controllers/helloController.js';

router.get('/', getHello);

export default router;
