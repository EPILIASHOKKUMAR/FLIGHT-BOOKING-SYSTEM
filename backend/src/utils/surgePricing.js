/**
 * Surge Pricing Logic
 * - 3+ booking attempts in 5 minutes → +10% surge
 * - Price resets after 10 minutes of no activity
 */

const SURGE_THRESHOLD = 3;
const SURGE_WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const RESET_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const SURGE_PERCENT = 10;

const calculateSurgePrice = (flight) => {
  const now = new Date();
  
  // Filter attempts within last 5 minutes
  const recentAttempts = flight.bookingAttempts.filter(attempt => {
    const attemptTime = new Date(attempt.timestamp);
    return (now - attemptTime) <= SURGE_WINDOW_MS;
  });

  // Check if price should reset (no attempts in 10 minutes)
  const lastAttempt = flight.bookingAttempts[flight.bookingAttempts.length - 1];
  let surgeResetTime = null;
  
  if (lastAttempt) {
    const lastAttemptTime = new Date(lastAttempt.timestamp);
    const timeSinceLastAttempt = now - lastAttemptTime;
    
    if (timeSinceLastAttempt > RESET_WINDOW_MS) {
      return {
        currentPrice: flight.basePrice,
        surgePercent: 0,
        shouldReset: true,
        surgeResetTime: null,
        attemptsInWindow: 0,
        attemptsNeeded: SURGE_THRESHOLD,
      };
    }
    
    // Calculate when surge will reset
    surgeResetTime = new Date(lastAttemptTime.getTime() + RESET_WINDOW_MS);
  }

  // Apply surge if 3+ attempts in 5 minutes
  if (recentAttempts.length >= SURGE_THRESHOLD) {
    const surgeAmount = Math.round(flight.basePrice * (SURGE_PERCENT / 100));
    return {
      currentPrice: flight.basePrice + surgeAmount,
      surgePercent: SURGE_PERCENT,
      shouldReset: false,
      surgeResetTime: surgeResetTime ? surgeResetTime.toISOString() : null,
      attemptsInWindow: recentAttempts.length,
      attemptsNeeded: SURGE_THRESHOLD,
    };
  }

  return {
    currentPrice: flight.basePrice,
    surgePercent: 0,
    shouldReset: false,
    surgeResetTime: null,
    attemptsInWindow: recentAttempts.length,
    attemptsNeeded: SURGE_THRESHOLD,
  };
};

const recordBookingAttempt = async (flight) => {
  flight.bookingAttempts.push({ timestamp: new Date() });
  
  // Keep only last 10 attempts to prevent bloat
  if (flight.bookingAttempts.length > 10) {
    flight.bookingAttempts = flight.bookingAttempts.slice(-10);
  }
  
  const surgeData = calculateSurgePrice(flight);
  flight.currentPrice = surgeData.currentPrice;
  flight.surgePercent = surgeData.surgePercent;
  
  await flight.save();
  return surgeData;
};

module.exports = { calculateSurgePrice, recordBookingAttempt };
