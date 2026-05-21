import type { Api } from "../api";
import express, { type Express, type RequestHandler } from 'express';
import cors, { type CorsOptions } from 'cors';
import morgan, { type Options as MorganOptions } from 'morgan';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import type { Route } from "../express/routes/route";
import { authMiddleware } from "./middlewares/auth.middleware";
import { adminMiddleware } from "./middlewares/admin.middleware";

export class ApiExpress implements Api {

    private app: Express;
    private viewRoutes: Route[];
    private premiumMiddleware: RequestHandler | null;

    private constructor(
        routes: Route[],
        env: "development" | "production" = "development",
        premiumMiddleware?: RequestHandler
    ) {
        this.viewRoutes = routes;
        this.premiumMiddleware = premiumMiddleware ?? null;
        this.app = express();
        this.app.use(cookieParser());
        this.app.use(helmet({
            frameguard: { action: "deny" },
            hsts: env === "production"
                ? { maxAge: 31536000, includeSubDomains: true, preload: true }
                : false,
            noSniff: true,
            hidePoweredBy: true,
            referrerPolicy: { policy: "strict-origin-when-cross-origin" },
            contentSecurityPolicy: env === "production"
                ? {
                    directives: {
                        defaultSrc: ["'self'"],
                        scriptSrc: ["'self'"],
                        styleSrc: ["'self'"],
                        imgSrc: ["'self'", "data:"],
                    },
                }
                : false,
        }));
        this.app.use(cors(this.buildCorsOptions(env)));
        if (env === "development") {
            this.app.use(morgan("dev"));
        } else {
            morgan.token("body", (req: express.Request) =>
                JSON.stringify(req.body)
            );
            this.app.use(
                morgan(
                ':remote-addr :method :url :status :res[content-length] - :response-time ms - body: :body',
                this.buildMorganOptions()
                )
            );
        }
        this.app.use((req, res, next) => {
            if (req.originalUrl === "/webhooks/stripe") {
                return next();
            }
            express.json({ limit: "50kb" })(req, res, next);
        });
        this.app.get("/health", (_, res) => res.status(200).json({ status: "ok" }));
        this.addRoutes(routes);
    }

    private buildCorsOptions(env: "development" | "production"): CorsOptions {
        const allowedOrigins =
            env === "production"
                ? (process.env.ALLOWED_ORIGINS ?? "").split(",").filter(Boolean)
                : ["http://localhost", "http://127.0.0.1"];
        return {
            origin: (origin, callback) => {
                if (!origin && env === "development") return callback(null, true);
                if (!origin || allowedOrigins.includes(origin)) {
                    callback(null, true);
                } else {
                    callback(new Error(`Origin ${origin} not allowed by CORS`));
                }
            },
            methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
            allowedHeaders: ["Content-Type", "Authorization", "Cookie"],
            exposedHeaders: ["X-Total-Count"],
            credentials: true,
            maxAge: 86400,
        };
    }

    private buildMorganOptions(): MorganOptions<express.Request, express.Response> {
        return {
            skip: (_req, res) => res.statusCode < 400,
            stream: { write: (message: string) => process.stdout.write(message) },
        };
    }

    public static create(
        routes: Route[],
        env: "development" | "production" = "development",
        premiumMiddleware?: RequestHandler
    ) {
        return new ApiExpress(routes, env, premiumMiddleware);
    }

    private isPremiumRoute(_path: string): boolean
    {
        return false;
    }

    private isAdminRoute(path: string): boolean
    {
        return path.startsWith("/admin");
    }

    private isProtectedRoute(path: string): boolean
    {
        return (
            path === "/auth/me" ||
            path.startsWith("/goals") ||
            path.startsWith("/users/:id") ||
            path.startsWith("/pdf/checkout") ||
            path.startsWith("/pdf/download") ||
            path.startsWith("/pdf/preview") ||
            path.startsWith("/subscriptions") ||
            path.startsWith("/blog")
        );
    }

    private addRoutes(routes: Route[]): void
    {
        routes.forEach((route) => {
            const path = route.getPath();
            const method = route.getHttpMethod();
            const handler = route.getHandler();

            if (path === "/webhooks/stripe") {
                this.app[method](
                    path,
                    express.raw({ type: 'application/json' }),
                    handler
                );
            } else if (this.isAdminRoute(path)) {
                this.app[method](path, adminMiddleware, handler);
            } else if (this.isPremiumRoute(path) && this.premiumMiddleware) {
                this.app[method](path, this.premiumMiddleware as any, handler);
            } else if (this.isProtectedRoute(path)) {
                this.app[method](path, authMiddleware, handler);
            } else {
                this.app[method](path, handler);
            }
        });
    }

    private listRoutes()
    {
        console.table(
            this.viewRoutes.map((r) => ({
                method: r.getHttpMethod().toUpperCase(),
                path: r.getPath(),
            }))
        );
    }

    public start(port: number)
    {
        this.app.listen(port, () => {
            console.log(`Servidor rodando na porta ${port}.`);
            this.listRoutes();
        });
    }
}
