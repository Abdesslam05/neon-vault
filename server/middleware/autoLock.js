const autoLock = async (req, res, next) => {
  const minutes = req.user?.autoLockMinutes ?? 0;
  if (!minutes || minutes <= 0) {
    return next();
  }

  const lastActive = req.user.lastActive || req.user.updatedAt;
  const diffMinutes = (Date.now() - new Date(lastActive).getTime()) / 60000;

  if (diffMinutes >= minutes) {
    return res.status(440).json({ message: 'Session locked. Please login again.' });
  }

  req.user.lastActive = new Date();
  await req.user.save();
  return next();
};

export default autoLock;
