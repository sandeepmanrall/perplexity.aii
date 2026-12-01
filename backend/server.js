import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");

import app from "./src/app.js"
import connectToDB from './src/config/database.js';





await connectToDB()

app.listen(3000, () => {
    console.log("server running on port 3000")
})





