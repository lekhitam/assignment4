const express = require("express");

const router = express.Router();

const reviewController = require("../controller/reviewController");

const validate = require("../middlewares/validationMiddleware");

const {
    createReviewSchema,
    updateReviewSchema,
    reviewIdSchema,
    getReviewsQuerySchema
} = require("../validationSchema/reviewValidationSchema");


router.post(
    "/createReview",
    validate(createReviewSchema, "body"),
    reviewController.createReview
);


router.get(
    "/getReviews",
    validate(getReviewsQuerySchema, "query"),
    reviewController.getReviews
);


router.get(
    "/getSingleReview/:id",
    validate(reviewIdSchema, "params"),
    reviewController.getSingleReview
);


router.patch(
    "/updateReview/:id",
    validate(reviewIdSchema, "params"),
    validate(updateReviewSchema, "body"),
    reviewController.updateReview
);


router.delete(
    "/deleteReview/:id",
    validate(reviewIdSchema, "params"),
    reviewController.deleteReview
);


module.exports = router;