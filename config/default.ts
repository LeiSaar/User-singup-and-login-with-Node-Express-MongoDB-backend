export default {
    port: 1337,
    dbUri: "mongodb://localhost:27017/restapi",   //Connect to the MongoDB server on localhost and use the database named restapi
    saltWorkFactor: 10,
    algorithm: "RS256",
    accessTokenTtl: "15m",
    refreshTokenTtl: "1y"
};
