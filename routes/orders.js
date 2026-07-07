import assert from "node:assert";

import {
    createOrder,
    getAllOrders,
    searchOrder
} from "../services/orderService.js";

import {
    streamReport
} from "../services/reportService.js";


export async function handleOrderRoutes(
    parsedUrl,
    res,
    orderEvents
) {


    // -----------------------------------------
    // PLACE ORDER
    // -----------------------------------------

    if (parsedUrl.pathname === "/order") {

        const customer =
            parsedUrl.searchParams.get(
                "customer"
            );

        const item =
            parsedUrl.searchParams.get(
                "item"
            );

        const quantity =
            parsedUrl.searchParams.get(
                "quantity"
            );


        try {

            const order =
                await createOrder(
                    customer,
                    item,
                    quantity
                );


            // Trigger event
            orderEvents.emit(
                "orderPlaced",
                order
            );


            res.end(
                `Order placed successfully

Order ID: ${order.orderId}

Customer: ${order.customer}

Item: ${order.item}

Quantity: ${order.quantity}`
            );

        }

        catch (error) {

            res.statusCode = 400;

            res.end(
                `Order Error: ${error.message}`
            );

        }


        return true;

    }


    // -----------------------------------------
    // VIEW ALL ORDERS
    // -----------------------------------------

    if (parsedUrl.pathname === "/orders") {

        try {

            const orders =
                await getAllOrders();


            res.end(orders);

        }

        catch (error) {

            res.statusCode = 500;

            res.end(
                error.message
            );

        }


        return true;

    }


    // -----------------------------------------
    // SEARCH ORDER
    // -----------------------------------------

    if (parsedUrl.pathname === "/search") {

        const orderId =
            parsedUrl.searchParams.get(
                "id"
            );


        if (!orderId) {

            res.statusCode = 400;

            res.end(
                "Please provide an Order ID"
            );

            return true;

        }


        try {

            const result =
                await searchOrder(
                    orderId
                );


            res.end(result);

        }

        catch (error) {

            res.statusCode = 500;

            res.end(
                error.message
            );

        }


        return true;

    }


    // -----------------------------------------
    // DOWNLOAD REPORT
    // -----------------------------------------

    if (
        parsedUrl.pathname
        === "/download-report"
    ) {

        res.setHeader(
            "Content-Type",
            "text/plain"
        );

        res.setHeader(
            "Content-Disposition",
            'attachment; filename="order-report.txt"'
        );


        streamReport(res);


        return true;

    }


    return false;

}