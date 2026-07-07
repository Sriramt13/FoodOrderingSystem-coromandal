import readline from "node:readline";
import util from "node:util";


const rl = readline.createInterface({

    input: process.stdin,

    output: process.stdout

});


rl.question(
    "Enter customer name: ",
    (customer) => {


        rl.question(
            "Enter food item: ",
            (item) => {


                rl.question(
                    "Enter quantity: ",
                    (quantity) => {


                        const message =
                            util.format(
                                "Order confirmed for %s: %s x %s",
                                customer,
                                quantity,
                                item
                            );


                        console.log("\n" + message);


                        rl.close();

                    }
                );

            }
        );

    }
);