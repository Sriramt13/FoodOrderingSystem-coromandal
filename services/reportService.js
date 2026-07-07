import { createReadStream } from "node:fs";
import path from "node:path";


const reportsFile = path.join(
    "data",
    "reports.txt"
);


export function streamReport(res) {

    const reportStream =
        createReadStream(
            reportsFile
        );


    reportStream.on(
        "error",
        () => {

            if (!res.headersSent) {

                res.statusCode = 404;

            }

            res.end(
                "Report file not found"
            );

        }
    );


    reportStream.pipe(res);

}