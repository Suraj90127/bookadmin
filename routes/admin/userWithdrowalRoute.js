import express from "express";
import { getAllUserReachage, getAllUserWithdrawals, updaterecharge, updateWithdrawalStatus } from "../../controllers/admin/userWithdrowal.js";
import { adminAuthMiddleware } from "../../middleware/authMiddleware.js";


const router = express.Router();


router.get("/user/withdrawals-list",adminAuthMiddleware, getAllUserWithdrawals);
router.put("/user-withdrawals/status", updateWithdrawalStatus);
router.get("/user/recharge-list",adminAuthMiddleware, getAllUserReachage);
router.put("/user-recharge/status", updaterecharge);



export default router;