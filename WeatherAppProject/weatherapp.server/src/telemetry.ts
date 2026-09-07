const appInsights = require("applicationinsights");

console.log("TELEMETRY FILE LOADED");

appInsights
  .setup(process.env.APPLICATIONINSIGHTS_CONNECTION_STRING)
  .setAutoCollectRequests(true)
  .setAutoCollectDependencies(true)
  .setAutoCollectPerformance(true, true)
  .setAutoCollectExceptions(true)
  .setAutoDependencyCorrelation(true)
  .setUseDiskRetryCaching(true)
  .start();

console.log("APPLICATION INSIGHTS STARTED");