const fs = require('fs');
const path = require('path');

const locations = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'locations.json')));

function getRandomLocation(req, res) {
  const randomIndex = Math.floor(Math.random() * locations.length);
  const location = locations[randomIndex];

  // hide name in production
  res.json({ lat: location.lat, lng: location.lng, name: location.name });
}

function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1 * Math.PI / 180) *
            Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function calculateScore(distanceInKm) {
  if (distanceInKm < 0.5) return 5000;
  if (distanceInKm < 5) return Math.floor(5000 - distanceInKm * 200);
  if (distanceInKm < 10) return Math.floor(4000 - (distanceInKm - 5) * 200);
  if (distanceInKm < 50) return Math.floor(3000 - (distanceInKm - 10) * 50);
  return Math.max(0, Math.floor(1000 - (distanceInKm - 50) * 20));
}

function checkGuess(req, res) {
  const { guessLat, guessLng, actualLat, actualLng } = req.body;

  const distance = getDistance(guessLat, guessLng, actualLat, actualLng);
  const score = calculateScore(distance);

  res.json({ distance: distance.toFixed(2), score });
}

module.exports = {
  getRandomLocation,
  checkGuess
};