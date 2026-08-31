// import proxy from "express-http-proxy"

// export const proxyWithHeader = (serviceUrl) => {
//     return proxy(serviceUrl, {
//         proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
//             if (srcReq.user) {
//                 proxyReqOpts.headers["x-user-id"] = srcReq.user.userId
//             }
//             return proxyReqOpts
//         }
//     })
// }

import proxy from "express-http-proxy";

export const proxyWithHeader = (serviceUrl) => {
    return proxy(serviceUrl, {
        proxyReqPathResolver: (req) => {
            const path = req.originalUrl
                .replace(/^\/api\/(file|project|ai|payment)/, "");

            console.log("Proxying to:", serviceUrl + path);

            return path;
        },

        proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
            if (srcReq.user) {
                proxyReqOpts.headers["x-user-id"] = srcReq.user.userId;

                console.log(
                    "Forwarded x-user-id:",
                    srcReq.user.userId
                );
            }

            return proxyReqOpts;
        },

        proxyErrorHandler: (err, res, next) => {
            console.error("PROXY ERROR:", err);
            next(err);
        }
    });
};