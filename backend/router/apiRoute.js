import express from 'express'
import multer from 'multer'

import { createUser } from '../controller/apiController.js'

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {  
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });
const router = express.Router()

router.post('/insert', upload.single('file'),createUser) 

export default router;