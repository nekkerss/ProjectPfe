const Claim = require("../models/Claim");

exports.createClaim = async (req, res) => {
  const claim = new Claim({
    ...req.body,
    userId: req.user.id
  });

  await claim.save();
  res.json(claim);
};

exports.getClaims = async (req, res) => {
  const claims = await Claim.find({ userId: req.user.id });
  res.json(claims);
};