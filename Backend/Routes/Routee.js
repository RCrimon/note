import express from 'express'
import { home, noteDelete, notePost, noteUpdate, singleNote } from '../Controller/notesController.js'

const router = express.Router()

router.get('/',home)
router.post('/notePost',notePost)
router.put('/noteUpdate/:id',noteUpdate)
router.delete('/noteDelete/:id',noteDelete)
router.get('/note/:id',singleNote)


export default router
