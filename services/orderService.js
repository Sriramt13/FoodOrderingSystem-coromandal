import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import assert from "node:assert";


// ---------------------------------------------
// FILE PATHS
// ---------------------------------------------

const ordersFile = path.join(
    "data",
    "orders.txt"
);

const reportsFile = path.join(
    "data",
    "reports.txt"
);

const activityFile = path.join(
    "logs",
    "activity.log"
);

const backupFile = path.join(
    "backups",
    "orders-backup.txt"
);


// ---------------------------------------------
// CREATE ORDER
// ---------------------------------------------

export async function createOrder(
    customer,
    item,
    quantity
) {

    // -----------------------------------------
    // ASSERT VALIDATION
    // -----------------------------------------

    assert.ok(
        customer,
        "Customer name is required"
    );

    assert.ok(
        item,
        "Food item is required"
    );

    assert.ok(
        quantity,
        "Quantity is required"
    );

    assert.strictEqual(
        typeof customer,
        "string",
        "Customer name must be a string"
    );

    assert.strictEqual(
        typeof item,
        "string",
        "Item must be a string"
    );

    assert.ok(
        Number(quantity) > 0,
        "Quantity must be greater than zero"
    );


    // -----------------------------------------
    // GENERATE UNIQUE ORDER ID
    // -----------------------------------------

    const orderId = crypto.randomUUID();


    // -----------------------------------------
    // CREATE ORDER OBJECT
    // -----------------------------------------

    const order = {

        orderId,

        customer,

        item,

        quantity: Number(quantity)

    };


    // -----------------------------------------
    // CREATE TEXT DATA
    // -----------------------------------------

    const orderData = `Order ID: ${order.orderId}
Customer: ${order.customer}
Item: ${order.item}
Quantity: ${order.quantity}

`;


    // -----------------------------------------
    // SAVE TO ORDERS FILE
    // -----------------------------------------

    await fs.appendFile(
        ordersFile,
        orderData
    );


    // -----------------------------------------
    // SAVE TO REPORT FILE
    // -----------------------------------------

    await fs.appendFile(
        reportsFile,
        orderData
    );


    // -----------------------------------------
    // SAVE ACTIVITY LOG
    // -----------------------------------------

    const logData =
        `Order created: ${order.orderId} - ${new Date().toISOString()}\n`;


    await fs.appendFile(
        activityFile,
        logData
    );


    // -----------------------------------------
    // CREATE BACKUP
    // -----------------------------------------

    const allOrders =
        await fs.readFile(
            ordersFile,
            "utf-8"
        );


    await fs.writeFile(
        backupFile,
        allOrders
    );


    return order;

}


// ---------------------------------------------
// GET ALL ORDERS
// ---------------------------------------------

export async function getAllOrders() {

    try {

        const data =
            await fs.readFile(
                ordersFile,
                "utf-8"
            );


        if (!data.trim()) {

            return "No orders found";

        }


        return data;

    }

    catch (error) {

        throw new Error(
            "Unable to read orders file"
        );

    }

}


// ---------------------------------------------
// SEARCH ORDER
// ---------------------------------------------

export async function searchOrder(orderId) {

    try {

        const data =
            await fs.readFile(
                ordersFile,
                "utf-8"
            );


        if (!data.trim()) {

            return "Order not found";

        }


        const orders =
            data
                .trim()
                .split("\n\n");


        const foundOrder =
            orders.find((order) => {

                return order.includes(
                    `Order ID: ${orderId}`
                );

            });


        if (!foundOrder) {

            return "Order not found";

        }


        return foundOrder;

    }

    catch (error) {

        throw new Error(
            "Unable to search orders"
        );

    }

}