yarn add express zod config cors express mongoose pino pino-pretty dayjs bcrypt jsonwebtoken lodash nanoid

yarn add @types/body-parser @types/config @types/cors @types/express @types/node @types/pino @types/bcrypt @types/jsonwebtoken @types/lodash @types/nanoid ts-node-dev typescript -D

// alternative if you want to use npm:
npm i express zod config cors express mongoose pino pino-pretty dayjs bcrypt jsonwebtoken lodash nanoid

npm i @types/body-parser @types/config @types/cors @types/express @types/node @types/pino @types/bcrypt @types/jsonwebtoken @types/lodash @types/nanoid ts-node-dev typescript -D


## mongo db setting with mongodb compass (powershell terminal)
1. Check whether MongoDB Server is installed
Get-Service MongoDB
In case it would stop running, try to run "Get-Start MongoDB" as administrator in your terminal

2. Connect using MongoDB Compass
2.1 Open MongoDB Compass
2.2 Click Add New Connection
2.3 Enter this connect string (e.g., mongodb://127.0.0.1:27017)
2.4 click "Save & Connect"

3. Create your database
In compass:
3.1 click "Create Database"
3.2 Database name: 
3.3 Collection Name
3.4 Click Create Database

4. Connect your Express application