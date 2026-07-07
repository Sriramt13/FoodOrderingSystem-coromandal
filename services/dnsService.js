import dns from "node:dns/promises";


export async function lookupDomain(domain) {

    try {

        const result =
            await dns.lookup(domain);


        return {

            domain: domain,

            ipAddress: result.address,

            family: result.family

        };

    }

    catch (error) {

        throw new Error(
            "Invalid domain or domain could not be resolved"
        );

    }

}