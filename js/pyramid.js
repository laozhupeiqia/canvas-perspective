// Pyramid: 1 apex + 4 base corners
const pyramidVS = [
    {x: 0,    y:  0.5, z: 0},      // 0 apex
    {x: 0.5,  y: -0.5, z:  0.5},  // 1 front-right
    {x: -0.5, y: -0.5, z:  0.5},  // 2 front-left
    {x: -0.5, y: -0.5, z: -0.5},  // 3 back-left
    {x: 0.5,  y: -0.5, z: -0.5},  // 4 back-right
];

const pyramidEdges = [
    // base
    [1, 2], [2, 3], [3, 4], [4, 1],
    // sides
    [0, 1], [0, 2], [0, 3], [0, 4],
];
