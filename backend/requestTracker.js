class RequestTracker {
  constructor() {
    this.requests = 0;
    this.resetInterval = 60000; // 1 minute
    this.historicalData = [];
    this.startTracking();
  }

  increment() {
    this.requests++;
  }

  getStats() {
    return {
      requests: this.requests,
      timestamp: new Date().toISOString()
    };
  }

  getHistoricalData() {
    return this.historicalData;
  }

  reset() {
    const stats = this.getStats();
    this.historicalData.push(stats);
    // Garder uniquement les 60 dernières minutes d'historique
    if (this.historicalData.length > 60) {
      this.historicalData.shift();
    }
    console.log('Statistiques des requêtes:', stats);
    this.requests = 0;
    return stats;
  }

  startTracking() {
    setInterval(() => this.reset(), this.resetInterval);
  }
}

module.exports = new RequestTracker();
