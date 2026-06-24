// Cube: 8 vertices
const cubeVS = [
    {x:  0.5, y:  0.5, z:  0.5},   // 0 front-top-right
    {x: -0.5, y:  0.5, z:  0.5},   // 1 front-top-left
    {x: -0.5, y: -0.5, z:  0.5},   // 2 front-bottom-left
    {x:  0.5, y: -0.5, z:  0.5},   // 3 front-bottom-right
    {x:  0.5, y:  0.5, z: -0.5},   // 4 back-top-right
    {x: -0.5, y:  0.5, z: -0.5},   // 5 back-top-left
    {x: -0.5, y: -0.5, z: -0.5},   // 6 back-bottom-left
    {x:  0.5, y: -0.5, z: -0.5},   // 7 back-bottom-right
];

// 12 edges of the cube (each vertex connects to exactly 3 edges)
const cubeEdges = [
    [0, 1], [1, 2], [2, 3], [3, 0],  // front face
    [4, 5], [5, 6], [6, 7], [7, 4],  // back face
    [0, 4], [1, 5], [2, 6], [3, 7],  // connect front to back
];
