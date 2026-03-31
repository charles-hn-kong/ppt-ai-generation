import { Router } from 'express';
import {onLoginByOpenId} from '../controllers/auth.controller';


const router = Router();

router.post('/loginByOpenid', onLoginByOpenId);

export default router