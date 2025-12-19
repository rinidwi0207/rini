const express=require("express");
const router=express.Router();
const c=require("../controllers/dosenController");

router.get("/",c.getAllDosen);
router.get("/:nidn",c.getDosenById);
router.post("/",c.createDosen);
router.put("/:nidn",c.updateDosen);
router.delete("/:nidn",c.deleteDosen);

module.exports=router;