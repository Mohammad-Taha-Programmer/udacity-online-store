# Storefront Backend Project

## Project Description

This proejct is a backend application for an imaginary online store whose frontend shows the store's products data for customers and other stakeholders.

## Required Technologies
The application must make use of the following libraries:
- Postgres
- Node/Express
- dotenv
- db-migrate
- jsonwebtoken
- jasmine

## Steps to Run the Project

### 1. Clone The Project to Your Device.
#### Open a terminal in the directory desired and run the command:
```
git clone https://github.com/Mohammad-Taha-Programmer/udacity-online-store.git
```

### 2.  Install Postgrs to your system using the suitable installers according to your Operating System:
#### go to the [download page](https://www.postgresql.org/download/) of the Postgres technology vendor, then choose the installing method that is compatible with your operating system, then use the documentation to know how to create a new postgres database and serve it on your system. you will need to be able to know the following information about your database:
- database name
- database username
- database password
- database port, which might be 5432 by default
- database host number, which is 127.0.0.1 in case your are serving it locally.

### 3. Open the cloned project using your favorite IDE or in a terminal and run the following commands in the terminal

``` 
npm install
touch .env
``` 
### 4. In .env file, add the database information you collected in step 2 above. 

#### For example if your database information is as follows: database host: 127.0.0.1, database name: online_store, database user: user123, database password: 123456, database port: 5432, application port: 3000, bellow is a screenshot from a .env file that contains the database information

![.env](dotenv_example.png)

### 4. in the terminal run the command
```
npm start
```

### 5. If the run is successful, go to the url: localhost:3000 in your browser, if the browser shows "hello, world!", then you're good to go!
