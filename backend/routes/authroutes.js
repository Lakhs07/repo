const express = require('express');
const router = express.Router() ; 
const {authMiddleware , isAdmin} = require("../middleware/authMiddleware")
const {createuser, loginUserCtrl, getAllUser, getUser, deleteUser , updatedUser} = require('../controllers/userCtrl');

router.post( '/register' , createuser);
router.post('/login' , loginUserCtrl);
router.get('/allUser' , getAllUser);
router.get('/:id' , authMiddleware ,isAdmin ,  getUser);
router.delete('/:id' , deleteUser);
router.put('/edit-user' , authMiddleware , updatedUser);


module.exports = router ; 