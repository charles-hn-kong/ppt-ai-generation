import {Router} from 'express';
import { generatePptFromOutline, getSynopsis } from '../controllers/ppt.controller';

const router = Router();

router.post('/getSynopsis', getSynopsis);
router.post('/getPPTJson', generatePptFromOutline)

export default router;