import { ApplicationInsights } from "@microsoft/applicationinsights-web";

export const appInsights = new ApplicationInsights({
    config: {
        connectionString: import.meta.env.APPLICATIONINSIGHTS_CONNECTION_STRING,
        enableCorsCorrelation: true,
        distributedTracingMode: 2
    }
});

appInsights.loadAppInsights();
appInsights.trackPageView();