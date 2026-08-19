const reviewService = require("../service/reviewService");

const createReview = async (req, res) => {
    try {
        const review = await reviewService.createReview(req.body);

        return res.status(201).json({
            success: true,
            message: "Review created successfully",
            data: review
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getReviews = async (req, res) => {
    try {
        const result = await reviewService.getReviews(req.query);

        return res.status(200).json({
            success: true,
            message: "Reviews fetched successfully",
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSingleReview = async (req, res) => {
    try {
        const review = await reviewService.getSingleReview(req.params.id);

        return res.status(200).json({
            success: true,
            message: "Review fetched successfully",
            data: review
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message
        });
    }
};

const updateReview = async (req, res) => {
    try {
        const review = await reviewService.updateReview(
            req.params.id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: "Review updated successfully",
            data: review
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteReview = async (req, res) => {
    try {
        const review = await reviewService.deleteReview(req.params.id);

        return res.status(200).json({
            success: true,
            message: "Review deleted successfully",
            data: review
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createReview,
    getReviews,
    getSingleReview,
    updateReview,
    deleteReview
};