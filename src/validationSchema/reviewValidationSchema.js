const Joi = require("joi");
const mongoose = require("mongoose");

const createReviewSchema = Joi.object({
    title: Joi.string().trim().required(),

    comment: Joi.string().trim().required(),

    rating: Joi.number().integer().min(1).max(5).required(),

    reviewerName: Joi.string().trim().required(),

    status: Joi.string()
        .valid("pending", "approved", "rejected")
        .optional(),

    isVerifiedPurchase: Joi.boolean().optional(),

    helpfulCount: Joi.number().integer().min(0).optional()
});

const updateReviewSchema = Joi.object({
    title: Joi.string().trim().optional(),

    comment: Joi.string().trim().optional(),

    rating: Joi.number().integer().min(1).max(5).optional(),

    reviewerName: Joi.string().trim().optional(),

    status: Joi.string()
        .valid("pending", "approved", "rejected")
        .optional(),

    isVerifiedPurchase: Joi.boolean().optional(),

    helpfulCount: Joi.number().integer().min(0).optional()
}).min(1);

const reviewIdSchema = Joi.object({
    id: Joi.string()
        .custom((value, helpers) => {
            if (!mongoose.Types.ObjectId.isValid(value)) {
                return helpers.error("any.invalid");
            }

            return value;
        })
        .required()
        .messages({
            "any.invalid": "Invalid review ID"
        })
});

const getReviewsQuerySchema = Joi.object({
    status: Joi.string()
        .valid("pending", "approved", "rejected")
        .optional(),

    minRating: Joi.number()
        .integer()
        .min(1)
        .max(5)
        .optional(),

    page: Joi.number()
        .integer()
        .min(1)
        .default(1),

    limit: Joi.number()
        .integer()
        .min(1)
        .max(100)
        .default(10)
});

module.exports = {
    createReviewSchema,
    updateReviewSchema,
    reviewIdSchema,
    getReviewsQuerySchema
};