require("../telemetry");
import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";

export async function GetForecast(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Http function processed request for url "${request.url}"`);
    const inputCity = request.query.get('inputCity');

    if (!inputCity) {
    return {
        status: 400,
        body: "City name is required"
        };
    }

    try {
            const key = "cae30d8065df82d7485f3952079bcc09";
            const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${inputCity}&appid=${key}&units=metric`);
            const responseData: any = await response.json();
            const today = new Date().toDateString();
            const currentHour = new Date().getHours();
            const dailyMap = new Map<string, any>();

            for (const item of responseData.list) {
                const itemKey = new Date(item.dt_txt).toDateString();
                const itemHour = new Date(item.dt_txt).getHours();

                if (itemKey === today) continue;

                if (!dailyMap.has(itemKey)) 
                    dailyMap.set(itemKey, item);
                else {
                    const existingItem = dailyMap.get(itemKey);
                    const existingHour = new Date(existingItem.dt_txt).getHours();
                    const diffCurrent = Math.abs(itemHour - currentHour);
                    const diffExisting = Math.abs(existingHour - currentHour);

                    if (diffCurrent < diffExisting) 
                        dailyMap.set(itemKey, item);
                }
            }

            const cards = Array.from(dailyMap.values()).map((item: any) => ({
                day: new Date(item.dt_txt).toLocaleDateString("en-US", {day: "numeric", month: "short"}),
                temperature: Math.round(item.main.temp),
                icon: item.weather[0].icon
            }));


            const chart = responseData.list.filter((item: any) => new Date(item.dt_txt).toDateString()).map((item: any) => ({
                time: new Date(item.dt_txt).toLocaleString("en-US", {day: "numeric", month: "short", hour: "numeric"}),
                temperature: Math.round(item.main.temp)
            }));
            
            return {
                status: 200,
                jsonBody: {
                    cards,
                    chart
                }
            };
    } catch (error: any) {
            return {
                status: 500,
                body: error.message
            };
        }
};

app.http('GetForecast', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: GetForecast
});
