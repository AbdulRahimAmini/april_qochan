const router = require('express').Router();
const Asset = require('../models/Asset');

router.get('/', async (req,res)=>{
  const data = await Asset.find();
  res.json(data);
});

router.post('/', async (req,res)=>{
  const asset = new Asset(req.body);
  await asset.save();
  res.json(asset);
});

router.delete('/:id', async (req,res)=>{
  await Asset.findByIdAndDelete(req.params.id);
  res.json({msg:'deleted'});
});

module.exports = router;
