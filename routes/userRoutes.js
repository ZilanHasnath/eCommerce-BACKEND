import express from 'express'

import {signup} from '../controllers/user/signupController.js'
import {login} from '../controllers/user/loginController.js'
import {profile} from '../controllers/user/profileController.js'

const router = express.Router()

router.post('/signup', signup)
router.post('/login', login)

router.get('/profile/:id', profile)

export default router;

