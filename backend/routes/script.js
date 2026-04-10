
const router = require('express').Router();
const Script = require('../models/Script');

router.post('/', async (req,res)=>{
  const script = new Script(req.body);
  await script.save();
  res.json(script);
});

router.get('/', async (req,res)=>{
  const scripts = await Script.find();
  res.json(scripts);
});

module.exports = router;
