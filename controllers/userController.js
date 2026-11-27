const User = require('../models/userModel');
const APIFeatures = require('./../utils/apiFeatures');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

exports.getAllUsers = (req, res) => {
    res.status(500).json({
        status: 'error',
        message: 'this route is not yet defined'
    });
};

exports.getUser = (req, res) => {
    res.status(500).json({
        status: 'fail',
        message: 'this route is not yet defined'
    });
};

exports.createUser = (req, res) => {
    res.status(500).json({
        status: 'fail',
        message: 'this route is not yet defined'
    });
};

exports.updateUser = (req, res) => {
    res.status(500).json({
        status: 'fail',
        message: 'this route is not yet defined'
    });
};

exports.deleteUser = (req, res) => {
    res.status(500).json({
        status: 'fail',
        message: 'this route is not yet defined'
    });
};
