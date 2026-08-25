export const routes = function (app: any): void {
    app.use('/api/user', require('./api/signup'));
    app.use('/api/worker', require('./api/worker'));
    app.use('/api/client', require('./api/client'));
    app.use('/api/tag', require('./api/tag'));
    app.use('/api/position', require('./api/position'));
    app.use('/api/event', require('./api/event'));
    app.use('/api/settings', require('./api/settings'));
    app.use('/api/viewSettings', require('./api/dashboard-view-settings'));
}