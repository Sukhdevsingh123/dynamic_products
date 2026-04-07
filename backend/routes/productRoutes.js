const router = require("express").Router();
const ctrl = require("../controllers/productController");

router.post("/", ctrl.create);
router.get("/", ctrl.getAll);
router.get("/filters/:categoryId", ctrl.getFilters);
router.get("/:id", ctrl.getById);
router.put("/:id", ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;