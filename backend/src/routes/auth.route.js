import express from "express";
import {signup,login,logout,onboard} from "../controllers/auth.controller.js";
import {protectRoute} from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup",signup);
router.post("/login",login);
router.post("/logout",logout);

router.post("/onboarding",protectRoute,onboard);

// --- ADDITIONAL Features ---
// forgot password functionality can be added later
// welcome email can be sent after signup

//Check if user is logged in 
// router.get("/me",protectRoute,(req,res)=>{
//     res.status(200).json({success:true,user:req.user});
// })

// auth.route.js #Modified
router.get("/me", protectRoute, async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized -> No user found" });
    }
    res.status(200).json(req.user);
  } catch (error) {
    console.error("Error in /me route:", error.message);
    res.status(500).json({ message: "Internal server error at /me" });
  }
});


export default router;