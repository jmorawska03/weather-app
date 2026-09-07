import { ApplicationInsights } from "@microsoft/applicationinsights-web";

const connectionString = import.meta.env.VITE_APPLICATIONINSIGHTS_CONNECTION_STRING;

if (connectionString) {
    const appInsights = new ApplicationInsights({
        config: {
            connectionString,
            enableCorsCorrelation: true,
            distributedTracingMode: 2
        }
    });

    appInsights.loadAppInsights();
    appInsights.trackPageView();
}