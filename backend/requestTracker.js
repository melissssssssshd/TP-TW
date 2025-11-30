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
    const stats = {
      requests: this.requests,
      timestamp: new Date().toISOString()
    };
    
    // Mise à jour de l'historique sans log
    this.historicalData.push({...stats});
    if (this.historicalData.length > 60) {
      this.historicalData.shift();
    }
    
    this.requests = 0;
    return stats;
  }

  getHistoricalData() {
    return this.historicalData;
  }

  reset() {
    const stats = this.getStats();
    // Garder uniquement les 60 dernières minutes d'historique
    // console.log('Statistiques des requêtes:', stats);
    return stats;
  }

  startTracking() {
    setInterval(() => this.reset(), this.resetInterval);
  }
}

module.exports = new RequestTracker();
