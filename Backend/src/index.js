const express= require("express");
const setupRoutes= require("./router")

const app = express();
const PORT= 3000;

app.use(express.json());

setupRoutes(app);

app.listen(PORT, () =>{
    console.log(`Backend running on port ${PORT}`)
})