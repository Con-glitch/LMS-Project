const {getSectionController, completeSectionController, completeFinalQuizController, getFinalQuizController} = require('../controllers/sectionController');
const { authenticate } = require('../middlewares/requireLogin');
const router = require("express").Router();

router.get("/course/:courseId/section/:sectionId", authenticate, getSectionController);

router.post("/complete-section", authenticate, completeSectionController)

router.get("/final-quiz/:courseId", authenticate, getFinalQuizController);

router.post("/submit-quiz", authenticate, completeFinalQuizController);


module.exports = router;