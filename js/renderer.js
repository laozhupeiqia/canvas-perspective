const BG = "#101010";
const FG = "#50FF50";

const game = document.getElementById("game");
game.width = 800;
game.height = 800;
const ctx = game.getContext("2d");

function clear() {
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, game.width, game.height);
}

function line(p1, p2) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = FG;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
}

function screen(p) {
    return {
        x: (p.x + 1) / 2 * game.width,
        y: (1 - (p.y + 1) / 2) * game.height,
    };
}

function project({x, y, z}) {
    return {x: x / z, y: y / z};
}

function translateZ({x, y, z}, dz) {
    return {x, y, z: z + dz};
}

function rotateXZ({x, y, z}, angle) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return {
        x: x * c - z * s,
        y: y,
        z: x * s + z * c,
    };
}

const models = [
    { name: "Cube",       vs: cubeVS,       edges: cubeEdges,       dz: 1.8, scale: 1   },
    { name: "Pyramid",    vs: pyramidVS,    edges: pyramidEdges,    dz: 1.8, scale: 1   },
    { name: "Penguin",    vs: penguinVS,    edges: penguinEdges,    dz: 1.8, scale: 1   },
    { name: "Sphere",     vs: sphereVS,     edges: sphereEdges,     dz: 1.8, scale: 1   },
];

let currentIdx = 1;
let currentVS = models[currentIdx].vs;
let currentEdges = models[currentIdx].edges;
let dz = models[currentIdx].dz;
let scale = models[currentIdx].scale;
let angle = 0;

const btnIds = ["btnCube", "btnPyramid", "btnPenguin", "btnSphere"];

window.selectModel = function(idx) {
    currentIdx = idx;
    const m = models[idx];
    currentVS = m.vs;
    currentEdges = m.edges;
    dz = m.dz;
    scale = m.scale;

    for (let i = 0; i < btnIds.length; i++) {
        document.getElementById(btnIds[i]).classList.toggle("active", i === idx);
    }
};

function frame() {
    angle += Math.PI / 60;
    clear();

    for (const [i, j] of currentEdges) {
        const va = currentVS[i];
        const vb = currentVS[j];
        if (va && vb) {
            line(
                screen(project(translateZ(rotateXZ(
                    {x: va.x * scale, y: va.y * scale, z: va.z * scale}, angle), dz))),
                screen(project(translateZ(rotateXZ(
                    {x: vb.x * scale, y: vb.y * scale, z: vb.z * scale}, angle), dz)))
            );
        }
    }

    requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
