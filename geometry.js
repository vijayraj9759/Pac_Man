const randomNumberBetween = function (min, max) {
  return Math.floor(Math.random() * max + min);
};


module.exports = {
  randomNumberBetween,
}