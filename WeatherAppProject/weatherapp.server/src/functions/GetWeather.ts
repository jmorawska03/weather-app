require("../telemetry");
import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";
import { CosmosClient } from "@azure/cosmos";
import { BlobServiceClient } from "@azure/storage-blob";
import crypto from "crypto";

export async function GetWeather(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Http function processed request for url "${request.url}"`);
    const inputCity = request.query.get('inputCity');

    if (!inputCity) {
    return {
        status: 400,
        body: "City name is required"
        };
    }

    try {
        const clientDatabase = new CosmosClient(process.env.COSMOS_DB_CONNECTION_STRING!);
        const database = clientDatabase.database("weather-db");
        const containerDatabase = database.container("weather-data");
        context.log("COSMOS:", process.env.COSMOS_DB_CONNECTION_STRING);

        const clientBlob = BlobServiceClient.fromConnectionString(process.env.BLOB_STORAGE_CONNECTION_STRING!);
        const containerBlob = clientBlob.getContainerClient("weather-info");
        context.log("BLOB:", process.env.BLOB_STORAGE_CONNECTION_STRING);

        const key = process.env.EXTERNAL_API_WEATHER_STRING;
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${inputCity}&appid=${key}&units=metric`);
        const responseData: any = await response.json();

        const fileBlob = `${inputCity}-${Date.now()}.json`;
        const containerBlock = containerBlob.getBlockBlobClient(fileBlob);
        await containerBlock.upload(JSON.stringify(responseData), Buffer.byteLength(JSON.stringify(responseData)));
        context.log("Added blob:", fileBlob);

        const result = {
            id: crypto.randomUUID(),
            city: responseData.name,
            searchCity: inputCity.trim().toLowerCase(),
            temperature: responseData.main.temp,
            humidity: responseData.main.humidity,
            wind: responseData.wind.speed,
            condition: responseData.weather[0].main,
            icon: responseData.weather[0].icon,
            timestamp: new Date().toISOString(),
            blobName: fileBlob,
            blobUrl: containerBlock.url
        };
        await containerDatabase.items.create(result);
        context.log("Saved record:", result);


        return {
            status: 200,
            jsonBody: result
        };

    }
    catch (error: any) {
        return {
            status: 500,
            body: error.message
        };
    }
};

app.http('GetWeather', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: GetWeather
});
