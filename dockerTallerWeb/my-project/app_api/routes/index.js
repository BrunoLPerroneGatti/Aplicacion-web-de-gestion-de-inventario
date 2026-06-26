var express = require('express');
var router = express.Router();


router.get('/Productos', ctrlLocations.locationInfo);
router.post('/Productos', ctrlLocations.locationsCreate);

module.exports = router;
