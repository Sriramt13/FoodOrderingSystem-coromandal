import { Buffer } from "node:buffer";
import util from "node:util";
import assert from "node:assert";


// ---------------------------------------------
// CALLBACK FUNCTION
// ---------------------------------------------

function kitchenStatus(
    orderId,
    callback
) {

    setTimeout(() => {

        callback(
            null,
            `Order ${orderId} is being prepared`
        );

    }, 1000);

}


// ---------------------------------------------
// CONVERT CALLBACK TO PROMISE
// ---------------------------------------------

const kitchenStatusPromise =
    util.promisify(
        kitchenStatus
    );


export async function handleUtilityRoutes(
    parsedUrl,
    res
) {


    // -----------------------------------------
    // BUFFER DEMONSTRATION
    // -----------------------------------------

    if (parsedUrl.pathname === "/buffer") {

        const text =
            parsedUrl.searchParams.get(
                "text"
            );


        if (!text) {

            res.statusCode = 400;

            res.end(
                "Please provide text"
            );


            return true;

        }


        const bufferData =
            Buffer.from(text);


        const decodedText =
            bufferData.toString();


        res.end(
            `Original Text: ${text}

Buffer: ${bufferData.inspect()}

Decoded Text: ${decodedText}`
        );


        return true;

    }


    // -----------------------------------------
    // UTIL FORMAT
    // -----------------------------------------

    if (parsedUrl.pathname === "/util-format") {

        const message =
            util.format(
                "Order %s placed successfully by %s",
                "ORD101",
                "Sri"
            );


        res.end(message);


        return true;

    }


    // -----------------------------------------
    // UTIL INSPECT
    // -----------------------------------------

    if (parsedUrl.pathname === "/util-inspect") {

        const order = {

            id: "ORD101",

            customer: "Sri",

            item: "Biryani",

            quantity: 2,

            status: {
                kitchen: "Preparing",
                payment: "Completed"
            }

        };


        const formattedObject =
            util.inspect(
                order,
                {
                    depth: null
                }
            );


        res.end(formattedObject);


        return true;

    }


    // -----------------------------------------
    // UTIL PROMISIFY
    // -----------------------------------------

    if (
        parsedUrl.pathname
        === "/util-promisify"
    ) {

        const orderId =
            parsedUrl.searchParams.get(
                "id"
            );


        if (!orderId) {

            res.statusCode = 400;

            res.end(
                "Please provide Order ID"
            );


            return true;

        }


        const result =
            await kitchenStatusPromise(
                orderId
            );


        res.end(result);


        return true;

    }


    // -----------------------------------------
    // ASSERT DEMONSTRATION
    // -----------------------------------------

    if (parsedUrl.pathname === "/assert-demo") {

        try {

            // 1. assert.ok()
            assert.ok(
                true,
                "Value must be true"
            );


            // 2. assert.strictEqual()
            assert.strictEqual(
                10,
                10
            );


            // 3. assert.deepStrictEqual()
            assert.deepStrictEqual(
                {
                    item: "Pizza",
                    quantity: 2
                },
                {
                    item: "Pizza",
                    quantity: 2
                }
            );


            // 4. assert.throws()
            assert.throws(
                () => {

                    throw new Error(
                        "Expected test error"
                    );

                }
            );


            res.end(
                `All assertion demonstrations passed:

1. assert.ok() passed

2. assert.strictEqual() passed

3. assert.deepStrictEqual() passed

4. assert.throws() passed`
            );

        }

        catch (error) {

            res.statusCode = 400;

            res.end(
                `Assertion Failed: ${error.message}`
            );

        }


        return true;

    }


    return false;

}