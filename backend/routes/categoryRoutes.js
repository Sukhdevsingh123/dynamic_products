const router = require("express").Router();
const ctrl = require("../controllers/categoryController");

router.post("/", ctrl.create);
router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);
router.get("/:id/attributes", ctrl.getAttributes);
router.put("/:id", ctrl.update);
router.delete("/:id", ctrl.deleteById);

module.exports = router;