const express = require('express')
const router = express.Router()

const libraryController = require('../controllers/library')
const {ensureAuth} = require('../middleware/auth')

router.post('/addpoke/:pokeName', ensureAuth,  libraryController.addPoke)


router.get('/', ensureAuth, libraryController.getPokes)
router.delete('/:pokeName', ensureAuth, libraryController.deletePoke)


module.exports = router