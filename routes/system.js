import os from "node:os";

import {
    lookupDomain
} from "../services/dnsService.js";


export async function handleSystemRoutes(
    parsedUrl,
    res
) {


    // -----------------------------------------
    // SYSTEM INFORMATION
    // -----------------------------------------

    if (parsedUrl.pathname === "/system") {

        const cpus = os.cpus();


        const systemInfo = `Operating System: ${os.platform()}

Architecture: ${os.arch()}

Hostname: ${os.hostname()}

Home Directory: ${os.homedir()}

Total Memory: ${os.totalmem()}

Free Memory: ${os.freemem()}

CPU Model: ${cpus[0]?.model || "Unknown"}

CPU Cores: ${cpus.length}
`;


        res.end(systemInfo);


        return true;

    }


    // -----------------------------------------
    // DOMAIN LOOKUP
    // -----------------------------------------

    if (parsedUrl.pathname === "/domain") {

        const domain =
            parsedUrl.searchParams.get(
                "name"
            );


        if (!domain) {

            res.statusCode = 400;

            res.end(
                "Please provide a domain name"
            );


            return true;

        }


        try {

            const result =
                await lookupDomain(
                    domain
                );


            res.end(
                `Domain: ${result.domain}

IP Address: ${result.ipAddress}

IP Version: IPv${result.family}`
            );

        }

        catch (error) {

            res.statusCode = 400;

            res.end(
                error.message
            );

        }


        return true;

    }


    return false;

}