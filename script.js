class Node {
    constructor(key) {
        this.key = key;
        this.left = null;
        this.right = null;
        this.height = 1;
        this.x = 0;
        this.y = 0;
        this.rotationType = null;
        this.rotationHighlight = false;
    }
}

class AVLTree {
    constructor() {
        this.root = null;
    }

    height(node) {
        return node ? node.height : 0;
    }

    balance(node) {
        return node ? this.height(node.left) - this.height(node.right) : 0;
    }

    rightRotate(y) {
        const x = y.left;
        const T2 = x.right;

        x.right = y;
        y.left = T2;

        y.height = Math.max(this.height(y.left), this.height(y.right)) + 1;
        x.height = Math.max(this.height(x.left), this.height(x.right)) + 1;

        return x;
    }

    leftRotate(x) {
        const y = x.right;
        const T2 = y.left;

        y.left = x;
        x.right = T2;

        x.height = Math.max(this.height(x.left), this.height(x.right)) + 1;
        y.height = Math.max(this.height(y.left), this.height(y.right)) + 1;

        return y;
    }

    insertNode(node, key) {
        if (!node) return new Node(key);

        if (key < node.key)
            node.left = this.insertNode(node.left, key);
        else if (key > node.key)
            node.right = this.insertNode(node.right, key);
        else
            return node;

        node.height = 1 + Math.max(this.height(node.left), this.height(node.right));

        const balance = this.balance(node);

    
        if (balance > 1 && key < node.left.key) node.rotationType = "LL Rotation";
        else if (balance < -1 && key > node.right.key) node.rotationType = "RR Rotation";
        else if (balance > 1 && key > node.left.key) node.rotationType = "LR Rotation";
        else if (balance < -1 && key < node.right.key) node.rotationType = "RL Rotation";
        else node.rotationType = null;


        if (node.rotationType) {
            node.rotationHighlight = true;
            draw(); // show red + label before rotation

            let rotated;
            if (node.rotationType === "LL Rotation") rotated = this.rightRotate(node);
            else if (node.rotationType === "RR Rotation") rotated = this.leftRotate(node);
            else if (node.rotationType === "LR Rotation") {
                node.left = this.leftRotate(node.left);
                rotated = this.rightRotate(node);
            }
            else if (node.rotationType === "RL Rotation") {
                node.right = this.rightRotate(node.right);
                rotated = this.leftRotate(node);
            }

            setTimeout(() => {
                this.clearHighlight(rotated);
                draw();
            }, 500);

            return rotated;
        }

        return node;
    }

    insert(key) {
        this.root = this.insertNode(this.root, key);
        draw(); 
    }

    clearHighlight(node) {
        if (!node) return;
        node.rotationHighlight = false;
        node.rotationType = null;
        this.clearHighlight(node.left);
        this.clearHighlight(node.right);
    }
}

// ----------- Drawing Code -----------
const canvas = document.getElementById("treeCanvas");
const ctx = canvas.getContext("2d");
const tree = new AVLTree();

function insertValue() {
    const value = parseInt(document.getElementById("valueInput").value);
    if (!isNaN(value)) {
        tree.insert(value);
        draw();
    }
    document.getElementById("valueInput").value = "";
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (tree.root) drawNode(tree.root, canvas.width / 2, 40, canvas.width / 4);
}

function drawNode(node, x, y, gap) {
    if (!node) return;

    node.x = x;
    node.y = y;

    if (node.left) {
        drawLine(x, y, x - gap, y + 70);
        drawNode(node.left, x - gap, y + 70, gap / 2);
    }

    if (node.right) {
        drawLine(x, y, x + gap, y + 70);
        drawNode(node.right, x + gap, y + 70, gap / 2);
    }

    drawCircle(node);
}

function drawCircle(node) {
    const bf = (node.left ? node.left.height : 0) - (node.right ? node.right.height : 0);


    ctx.fillStyle = node.rotationHighlight ? "#e74c3c" : "#4CAF50";

    ctx.beginPath();
    ctx.arc(node.x, node.y, 20, 0, Math.PI*2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "white";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(node.key, node.x, node.y);


    ctx.font = "10px Arial";
    ctx.fillText(`bf:${bf}`, node.x, node.y + 14);

    if (node.rotationType) {
        ctx.fillStyle = "blue";
        ctx.font = "16px Arial";
        ctx.fillText(node.rotationType, node.x, node.y - 30);
    }
}

function drawLine(x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
}
