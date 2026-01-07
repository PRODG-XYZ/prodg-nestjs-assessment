# NestJS Technical Assessment

This is a simple NestJS application that will be used to demonstrate your programming and problem-solving skills. This codebase contains one module which has a controller, a service, several entities, dtos, and a TypeORM data source configuration.

## Getting Started

To get started, follow these steps:

1. Clone the repository to your local machine.
2. Run `docker compose up --build` to start the application and its PostgreSQL database.

## Task 1: Review the code

1. Review the code within the App module and identify:
   - Any bugs that could cause the application to break
   - Poor coding practices that affect maintainability
   - Any anti-patterns

2. For each issue you identify:
   - Explain why it's problematic
   - Propose a solution and fix it within the code
   - Describe the benefits of your suggested improvement
   - Implement the solution you have described

3. Additionally, suggest general improvements to the code to make it more readable and maintainable.

## Task 2: Feature Implementation

Add a new endpoint called `/export-to-csv` the endpoint should receive a request to fetch transactions in a given period and return a .csv file as a download.
