const express = require('express');
const router = express.Router();
const Coupon = require('../models/Coupon');
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Get all coupons
// @route   GET /api/coupons
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
  const coupons = await Coupon.find({});
  res.json(coupons);
});

// @desc    Create a coupon
// @route   POST /api/coupons
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
  const { code, discount, expiryDate } = req.body;
  const couponExists = await Coupon.findOne({ code });

  if (couponExists) {
    return res.status(400).json({ message: 'Coupon already exists' });
  }

  const coupon = await Coupon.create({
    code,
    discount,
    expiryDate,
  });

  res.status(201).json(coupon);
});

// @desc    Delete a coupon
// @route   DELETE /api/coupons/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);

  if (coupon) {
    await coupon.deleteOne();
    res.json({ message: 'Coupon removed' });
  } else {
    res.status(404).json({ message: 'Coupon not found' });
  }
});

// @desc    Validate a coupon
// @route   POST /api/coupons/validate
// @access  Private
router.post('/validate', protect, async (req, res) => {
  const { code } = req.body;
  const coupon = await Coupon.findOne({ code });

  if (coupon && new Date(coupon.expiryDate) > new Date()) {
    res.json(coupon);
  } else {
    res.status(400).json({ message: 'Invalid or expired coupon' });
  }
});

module.exports = router;
