# Weather Report App

A cloud-based weather application developed for the **Introduction to Cloud Computing** course. The project focuses on retrieving, displaying and storing weather data using a serverless architecture based on **Microsoft Azure**.

## Project Overview

The application allows users to search for a selected city and view its current weather conditions and forecast. This information is also stored in the cloud, allowing users to access their recent history.
The solution combines Microsoft Azure services with the **OpenWeatherMap API** to provide the complete application workflow.
 
## Technologies

* **Language**: TypeScript
* **Frontend**: React, Azure Static Web Apps
* **Cloud Platform**: Microsoft Azure
* **Database**: Azure Cosmos DB
* **Storage**: Azure Blob Storage
* **External API**: OpenWeatherMap
* **Deployment**: GitHub Actions

## Key Features

* **Serverless Architecture**: Backend functionality is implemented using Azure Functions and connected through API Management.
* **Cloud Data Storage**: Weather data is stored using Cosmos DB and Blob Storage.
* **Automated Deployment**: The frontend is deployed to Azure Static Web Apps using a GitHub Actions CI/CD workflow.
* **API Integration**: The application communicates with OpenWeatherMap to retrieve weather and forecast data.
* **Data Visualization**: Weather information is presented through forecast cards and a temperature chart.


## Application Architecture

The application follows the workflow:

**User → Static Web App → API Management → Azure Functions → OpenWeatherMap API**

Retrieved weather data is processed by the backend and stored in **Cosmos DB** and **Blob Storage**. The processed information is then returned to the frontend and displayed to the user.


## Report

The detailed description of the architecture, implementation and deployment is available in the project documentation.

**[View the full documentation (Documentation.pdf)](Documentation.pdf)**


## Setup and Execution
1. Install the required dependencies:

```bash
npm install
```

2. Start the frontend application:

```bash
npm run dev
```

3. For a production build:

```bash
npm run build
```

The project can be deployed using **Azure Static Web Apps** with the configured GitHub Actions workflow and is
available at: **https://agreeable-rock-03f5c1a03.7.azurestaticapps.net**


## Key Conclusions

The project demonstrates the benefits of using a serverless cloud architecture for applications with event-driven workloads. By using managed Azure services, it does not require dedicated server infrastructure, while backend functions can be executed when needed. This approach simplifies deployment and maintenance and allows to scale more easily as the number of requests changes.
