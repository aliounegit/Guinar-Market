/**
 * Logger utility pour le développement et la production
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
    timestamp: string;
    level: LogLevel;
    message: string;
    data?: any;
    stack?: string;
}

class Logger {
    private isDevelopment = process.env.NODE_ENV === 'development';

    private formatMessage(level: LogLevel, message: string, data?: any): LogEntry {
        return {
            timestamp: new Date().toISOString(),
            level,
            message,
            data,
        };
    }

    private log(level: LogLevel, message: string, data?: any) {
        const entry = this.formatMessage(level, message, data);

        // Console en développement
        if (this.isDevelopment) {
            const style = this.getConsoleStyle(level);
            console.log(
                `%c[${level.toUpperCase()}] ${entry.timestamp}`,
                style,
                message,
                data || ''
            );
        }

        // En production, envoyer à un service (Sentry, LogRocket, etc.)
        if (!this.isDevelopment && level === 'error') {
            this.sendToErrorService(entry);
        }
    }

    private getConsoleStyle(level: LogLevel): string {
        const styles = {
            debug: 'color: #6B7280',
            info: 'color: #3B82F6',
            warn: 'color: #F59E0B',
            error: 'color: #EF4444; font-weight: bold',
        };
        return styles[level];
    }

    private sendToErrorService(entry: LogEntry) {
        // TODO: Intégrer avec Sentry ou autre service
        // if (window.Sentry) {
        //   window.Sentry.captureException(new Error(entry.message), {
        //     extra: entry.data,
        //   });
        // }
    }

    debug(message: string, data?: any) {
        this.log('debug', message, data);
    }

    info(message: string, data?: any) {
        this.log('info', message, data);
    }

    warn(message: string, data?: any) {
        this.log('warn', message, data);
    }

    error(message: string, error?: Error | any, data?: any) {
        const entry = this.formatMessage('error', message, {
            ...data,
            error: error?.message,
            stack: error?.stack,
        });

        if (this.isDevelopment) {
            console.error(
                `%c[ERROR] ${entry.timestamp}`,
                this.getConsoleStyle('error'),
                message,
                error,
                data || ''
            );
        }

        if (!this.isDevelopment) {
            this.sendToErrorService(entry);
        }
    }

    // Méthode pour tracker les performances
    time(label: string) {
        if (this.isDevelopment) {
            console.time(label);
        }
    }

    timeEnd(label: string) {
        if (this.isDevelopment) {
            console.timeEnd(label);
        }
    }
}

export const logger = new Logger();

// Utilisation:
// logger.info('User logged in', { userId: '123' });
// logger.error('Failed to fetch orders', error, { orderId: '456' });
// logger.time('fetchOrders');
// await fetchOrders();
// logger.timeEnd('fetchOrders');
