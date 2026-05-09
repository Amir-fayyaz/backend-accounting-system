import { config } from 'dotenv';
import { Params } from 'nestjs-pino';

config();

const isProduction = process.env.NODE_ENV === 'production';
const isDevelopment = process.env.NODE_ENV === 'development';

export const loggerConfig: Params = {
  pinoHttp: {
    level: isProduction ? 'info' : 'debug',

    name: 'accounting-app',

    timestamp: () => `,"time":"${new Date().toISOString()}"`,

    transport: isDevelopment
      ? {
          target: 'pino-pretty',
          options: {
            singleLine: true,
            colorize: true,
            levelFirst: true,
            translateTime: 'yyyy-mm-dd HH:MM:ss',
            ignore: 'pid,hostname',
          },
        }
      : undefined,

    autoLogging: {
      ignore: (req) => {
        return req.url === '/health' || req.url === '/metrics';
      },
    },

    serializers: {
      req: (req) => ({
        method: req.method,
        url: req.url,
        ip: req.ip,
        headers: {
          'user-agent': req.headers['user-agent'],
          'content-type': req.headers['content-type'],
        },
      }),
      res: (res) => ({
        statusCode: res.statusCode,
      }),
    },

    customProps: (req) => ({
      context: 'HTTP',
      requestId: req.id,
      //   userId: req?.user?.id,
    }),

    wrapSerializers: true,

    redact: {
      paths: [
        'req.headers.authorization',
        'req.body.password',
        'req.body.token',
        'req.body.refreshToken',
      ],
      censor: '***REDACTED***',
    },
  },
};
