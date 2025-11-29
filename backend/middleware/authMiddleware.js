

const auth = (roles = []) => {
  return (req, res, next) => {
    
    next();
  };
};

module.exports = auth;
