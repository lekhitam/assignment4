const Review = require("../model/reviewModel");

const createReview = async (reviewData) => {
    const review = new Review(reviewData);

    return await review.save();
};

const getReviews = async (query) => {
    const {
        status,
        minRating,
        page = 1,
        limit = 10
    } = query;

    const filter = {};

    if (status) {
        filter.status = status;
    }

    if (minRating) {
        filter.rating = {
            $gte: Number(minRating)
        };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const reviews = await Review.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit));

    const total = await Review.countDocuments(filter);

    return {
        reviews,
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit))
    };
};

const getSingleReview = async (id) => {
    const review = await Review.findById(id);

    if (!review) {
        const error = new Error("Review not found");
        error.statusCode = 404;
        throw error;
    }

    return review;
};

const updateReview = async (id, updateData) => {
    const review = await Review.findById(id);

    if (!review) {
        const error = new Error("Review not found");
        error.statusCode = 404;
        throw error;
    }

    Object.keys(updateData).forEach((key) => {
        review[key] = updateData[key];
    });

    return await review.save();
};

const deleteReview = async (id) => {
    const deletedReview = await Review.findByIdAndDelete(id);

    if (!deletedReview) {
        const error = new Error("Review not found");
        error.statusCode = 404;
        throw error;
    }

    return deletedReview;
};

module.exports = {
    createReview,
    getReviews,
    getSingleReview,
    updateReview,
    deleteReview
};