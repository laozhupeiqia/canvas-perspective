// Sphere: UV sphere generated with latitude/longitude
const sphereLatSteps = 10;
const sphereLonSteps = 16;
const sphereRadius = 0.5;
const sphereVS = [];
const sphereEdges = [];

for (let lat = 0; lat <= sphereLatSteps; lat++) {
    const theta = -Math.PI/2 + Math.PI * lat / sphereLatSteps;
    const y = sphereRadius * Math.sin(theta);
    const r = sphereRadius * Math.cos(theta);
    for (let lon = 0; lon < sphereLonSteps; lon++) {
        const phi = 2 * Math.PI * lon / sphereLonSteps;
        sphereVS.push({
            x: r * Math.cos(phi),
            y: y,
            z: r * Math.sin(phi)
        });
    }
}

// Latitude edges
for (let lat = 0; lat <= sphereLatSteps; lat++) {
    for (let lon = 0; lon < sphereLonSteps; lon++) {
        const a = lat * sphereLonSteps + lon;
        const b = lat * sphereLonSteps + (lon + 1) % sphereLonSteps;
        sphereEdges.push([a, b]);
    }
}

// Longitude edges
for (let lat = 0; lat < sphereLatSteps; lat++) {
    for (let lon = 0; lon < sphereLonSteps; lon++) {
        const a = lat * sphereLonSteps + lon;
        const b = (lat + 1) * sphereLonSteps + lon;
        sphereEdges.push([a, b]);
    }
}
