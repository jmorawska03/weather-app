require("../telemetry");
import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";
import { CosmosClient } from "@azure/cosmos";

export async function GetHistory(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Http function processed request for url "${request.url}"`);
    const inputCity = request.query.get('inputCity');

    if (!inputCity) {
    return {
        status: 400,
        body: "City name is required"
        };
    }

    try {
        const client = new CosmosClient(process.env.COSMOS_DB_CONNECTION_STRING!);
        const database = client.database("weather-db");
        const container = database.container("weather-data");
        context.log("COSMOS:", process.env.COSMOS_DB_CONNECTION_STRING);

        const allInfo = {query:"SELECT * FROM c WHERE c.searchCity = @city ORDER BY c.timestamp DESC",
            parameters: [
                {name: "@city", value: inputCity.toLowerCase()}
            ]
        };
        const result = await container.items.query(allInfo).fetchAll();
        context.log("Get:", result);

        return {
            status: 200,
            jsonBody: result.resources
        }
    }
    catch (error: any) {
        return { 
            status: 500,
            body: error.message
        };
    }
};

app.http('GetHistory', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: GetHistory
});
