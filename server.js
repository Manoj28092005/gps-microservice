const express = require('express');
const client = require('prom-client');

const app = express();
const port = 3000;

// Prometheus metrics
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

// GPS API
app.get('/location', (req, res) => {
    res.json({
        classroom: "Cloud Lab",
        latitude: 13.0827,
        longitude: 80.2707
    });
});

// Metrics endpoint
app.get('/metrics', async (req, res) => {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});