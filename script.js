// Node positions (adjusted so they appear inside graph area)
const nodes = {
    A: { x: 60,  y: 80  },
    B: { x: 260, y: 60  },
    C: { x: 440, y: 120 },
    D: { x: 160, y: 300 },
    E: { x: 360, y: 320 }
};

// Weighted graph edges
const edges = [
    ["A", "B", 4],
    ["A", "D", 2],
    ["B", "C", 3],
    ["B", "D", 5],
    ["C", "E", 1],
    ["D", "E", 6]
];

let selected = [];
const graph = document.getElementById("graph");
const resultBox = document.getElementById("result");

// Draw nodes
Object.keys(nodes).forEach(id => {
    const n = document.createElement("div");
    n.className = "node";
    n.innerText = id;
    n.style.left = nodes[id].x + "px";
    n.style.top = nodes[id].y + "px";
    n.onclick = () => selectNode(id, n);
    graph.appendChild(n);
});

// Draw edges + labels
edges.forEach(([a, b, w]) => drawEdge(a, b, w, false));

function drawEdge(a, b, weight, isPath) {
    const x1 = nodes[a].x + 22;
    const y1 = nodes[a].y + 22;
    const x2 = nodes[b].x + 22;
    const y2 = nodes[b].y + 22;

    const length = Math.hypot(x2 - x1, y2 - y1);
    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

    const edge = document.createElement("div");
    edge.className = isPath ? "edge path" : "edge";
    edge.style.width = length + "px";
    edge.style.left = x1 + "px";
    edge.style.top = y1 + "px";
    edge.style.transform = `rotate(${angle}deg)`;
    graph.appendChild(edge);

    // Show weight
    const label = document.createElement("div");
    label.className = "edge-weight";
    label.innerText = weight;
    label.style.left = (x1 + x2) / 2 + "px";
    label.style.top = (y1 + y2) / 2 + "px";
    graph.appendChild(label);
}

// Selecting nodes
function selectNode(id, el) {
    if (selected.length === 2) {
        document.querySelectorAll(".edge.path").forEach(e => e.remove());
        document.querySelectorAll(".node").forEach(n => n.classList.remove("selected"));
        selected = [];
    }

    el.classList.add("selected");
    selected.push(id);

    if (selected.length === 2) {
        const output = dijkstra(selected[0], selected[1]);
        showPath(output);
    }
}

// Dijkstra Algorithm
function dijkstra(start, end) {
    const dist = {}, prev = {}, pq = new Set(Object.keys(nodes));
    Object.keys(nodes).forEach(n => dist[n] = Infinity);
    dist[start] = 0;

    while (pq.size) {
        let u = [...pq].reduce((a,b)=> dist[a] < dist[b] ? a : b);
        pq.delete(u);

        edges.forEach(([a,b,w]) => {
            if (a === u || b === u) {
                const v = (a === u ? b : a);
                const alt = dist[u] + w;
                if (alt < dist[v]) {
                    dist[v] = alt;
                    prev[v] = u;
                }
            }
        });
    }

    const path = [];
    let n = end;
    while (n) { path.unshift(n); n = prev[n]; }

    return { path, distance: dist[end] };
}

function showPath({ path, distance }) {
    resultBox.innerHTML = `<b>Path:</b> ${path.join(" → ")}<br><b>Distance:</b> ${distance}`;

    for (let i=0; i<path.length-1; i++) {
        drawEdge(path[i], path[i+1], "", true);
    }
}
