// Improved Clouds - More cloud-like appearance
const c = document.getElementById('clouds'), ctx = c.getContext('2d');
let w, h;

function resize() {
  w = window.innerWidth;
  h = window.innerHeight;
  c.width = w;
  c.height = h;
}
window.addEventListener('resize', resize);
resize();

let cloudClusters = [];
const clusterCount = 15;
const pixelSize = 8;

function createCloudShape() {
  const shapes = [
    [[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2]],
    [[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[1,3],[2,3]],
    [[0,1],[1,0],[2,0],[3,0],[1,1],[2,1],[3,1],[4,1],[2,2],[3,2],[4,2]]
  ];
  return shapes[Math.floor(Math.random() * shapes.length)];
}

for(let i = 0; i < clusterCount; i++) {
  cloudClusters.push({
    x: Math.random() * w,
    y: Math.random() * h * 0.4,
    speed: Math.random() * 0.3 + 0.05,
    opacity: Math.random() * 0.4 + 0.2,
    shape: createCloudShape(),
    scale: Math.random() * 0.5 + 0.8
  });
}

function drawCluster(cluster) {
  ctx.fillStyle = '#888888';
  ctx.globalAlpha = cluster.opacity;
  const size = pixelSize * cluster.scale;
  for (let [dx, dy] of cluster.shape) {
    ctx.fillRect(cluster.x + dx * size, cluster.y + dy * size, size, size);
  }
}

function cloudLoop() {
  ctx.clearRect(0, 0, w, h);
  for (let cluster of cloudClusters) {
    drawCluster(cluster);
    cluster.x += cluster.speed;
    if (cluster.x > w + pixelSize * 6) {
      cluster.x = -pixelSize * 8;
      cluster.y = Math.random() * h * 0.4;
    }
  }
  requestAnimationFrame(cloudLoop);
}
cloudLoop();

// Improved Rain - More realistic grey rain
const rc = document.getElementById('rain'), rctx = rc.getContext('2d');
function rresize() {
  rc.width = w = window.innerWidth;
  rc.height = h = window.innerHeight;
}
window.addEventListener('resize', rresize);
rresize();

let drops = Array.from({length: 80}, () => [
  Math.random() * w,
  Math.random() * h,
  Math.random() * 0.8 + 0.5,
  Math.random() * 15 + 8
]);

function rloop() {
  rctx.clearRect(0, 0, w, h);
  for(let d of drops) {
    rctx.globalAlpha = 0.3;
    rctx.strokeStyle = '#999999';
    rctx.beginPath();
    rctx.moveTo(d[0], d[1]);
    rctx.lineTo(d[0] + 1, d[1] + d[3]);
    rctx.lineWidth = d[2];
    rctx.stroke();
    d[1] = (d[1] + d[2] * 6) % (h + 50);
    if (Math.random() < 0.001) {
      d[0] = (d[0] + Math.random() * 2 - 1 + w) % w;
    }
  }
  requestAnimationFrame(rloop);
}
rloop();
