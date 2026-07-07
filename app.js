import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import EventEmitter from "node:events";
import { setTimeout, setInterval } from "node:timers";

import { handleOrderRoutes } from "./routes/orders.js";
import { handleSystemRoutes } from "./routes/system.js";
import { handleUtilityRoutes } from "./routes/utility.js";


// ---------------------------------------------
// CREATE FOLDER PATHS
// ---------------------------------------------

const dataFolder = path.join("data");
const logsFolder = path.join("logs");
const backupsFolder = path.join("backups");


// ---------------------------------------------
// CREATE FOLDERS
// ---------------------------------------------

await fs.mkdir(dataFolder, {
    recursive: true
});

await fs.mkdir(logsFolder, {
    recursive: true
});

await fs.mkdir(backupsFolder, {
    recursive: true
});


// ---------------------------------------------
// CREATE FILE PATHS
// ---------------------------------------------

const ordersFile = path.join(
    dataFolder,
    "orders.txt"
);

const reportsFile = path.join(
    dataFolder,
    "reports.txt"
);

const activityFile = path.join(
    logsFolder,
    "activity.log"
);

const backupFile = path.join(
    backupsFolder,
    "orders-backup.txt"
);


// ---------------------------------------------
// CREATE FILES IF THEY DON'T EXIST
// ---------------------------------------------

await fs.appendFile(ordersFile, "");

await fs.appendFile(reportsFile, "");

await fs.appendFile(activityFile, "");

await fs.appendFile(backupFile, "");


// ---------------------------------------------
// CREATE EVENT EMITTER
// ---------------------------------------------

const orderEvents = new EventEmitter();


// ---------------------------------------------
// EVENT LISTENER
// ---------------------------------------------

orderEvents.on("orderPlaced", (order) => {

    console.log(
        `New order placed: ${order.orderId}`
    );

    console.log(
        `Customer: ${order.customer}`
    );

    console.log(
        `Item: ${order.item}`
    );


    // Delayed timer
    setTimeout(() => {

        console.log(
            `Order ${order.orderId} confirmed by kitchen`
        );

    }, 3000);

});


// ---------------------------------------------
// REPEATED BACKGROUND TIMER
// ---------------------------------------------

setInterval(() => {

    console.log(
        "Background Task: Checking kitchen order status..."
    );

}, 30000);


// ---------------------------------------------
// CREATE SERVER
// ---------------------------------------------

const server = http.createServer(
    async (req, res) => {

        try {

            const parsedUrl = new URL(
                req.url,
                "http://localhost:3000"
            );


            // ---------------------------------
            // HOME
            // ---------------------------------

            if (parsedUrl.pathname === "/") {

                res.end(
                    "Welcome to Online Food Ordering & Kitchen Management System"
                );

                return;
            }


            // ---------------------------------
            // ORDER ROUTES
            // ---------------------------------

            const orderHandled =
                await handleOrderRoutes(
                    parsedUrl,
                    res,
                    orderEvents
                );


            if (orderHandled) {
                return;
            }


            // ---------------------------------
            // SYSTEM ROUTES
            // ---------------------------------

            const systemHandled =
                await handleSystemRoutes(
                    parsedUrl,
                    res
                );


            if (systemHandled) {
                return;
            }


            // ---------------------------------
            // UTILITY ROUTES
            // ---------------------------------

            const utilityHandled =
                await handleUtilityRoutes(
                    parsedUrl,
                    res
                );


            if (utilityHandled) {
                return;
            }


            // ---------------------------------
            // INVALID ROUTE
            // ---------------------------------

            res.statusCode = 404;

            res.end(
                "404 Page Not Found"
            );

        }

        catch (error) {

            console.error(error);

            res.statusCode = 500;

            res.end(
                "Internal Server Error"
            );

        }

    }
);


// ---------------------------------------------
// START SERVER
// ---------------------------------------------

server.listen(3000, () => {

    console.log(
        "Server running at http://localhost:3000"
    );

});