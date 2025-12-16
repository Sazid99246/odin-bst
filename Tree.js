const Node = require('./Node');

class Tree {
    constructor(array) {
        const cleaned = [...new Set(array)].sort((a, b) => a - b);
        this.root = this.buildTree(cleaned);
    }

    buildTree(array) {
        if (array.length === 0) return null;
        const mid = Math.floor(array.length / 2);
        const root = new Node(array[mid]);
        root.left = this.buildTree(array.slice(0, mid));
        root.right = this.buildTree(array.slice(mid + 1));
        return root;
    }

    insert(value, node = this.root) {
        if (!node) return new Node(value);
        if (value < node.data) node.left = this.insert(value, node.left);
        else if (value > node.data) node.right = this.insert(value, node.right);
        return node;
    }

    deleteItem(value, node = this.root) {
        if (!node) return null;

        if (value < node.data) {
            node.left = this.deleteItem(value, node.left);
        } else if (value > node.data) {
            node.right = this.deleteItem(value, node.right);
        } else {
            if (!node.left) return node.right;
            if (!node.right) return node.left;

            let successor = node.right;
            while (successor.left) successor = successor.left;

            node.data = successor.data;
            node.right = this.deleteItem(successor.data, node.right);
        }
        return node;
    }

    find(value, node = this.root) {
        if (!node) return null;
        if (value === node.data) return node;
        return value < node.data
            ? this.find(value, node.left)
            : this.find(value, node.right);
    }

    levelOrderForEach(callback) {
        if (!callback) throw new Error('Callback required');
        const queue = [this.root];
        while (queue.length) {
            const node = queue.shift();
            callback(node);
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }

    inOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error('Callback required');
        if (!node) return;
        this.inOrderForEach(callback, node.left);
        callback(node);
        this.inOrderForEach(callback, node.right);
    }

    preOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error('Callback required');
        if (!node) return;
        callback(node);
        this.preOrderForEach(callback, node.left);
        this.preOrderForEach(callback, node.right);
    }

    postOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error('Callback required');
        if (!node) return;
        this.postOrderForEach(callback, node.left);
        this.postOrderForEach(callback, node.right);
        callback(node);
    }

    height(value) {
        const node = this.find(value);
        if (!node) return null;

        const heightRec = (n) => {
            if (!n) return -1;
            return 1 + Math.max(heightRec(n.left), heightRec(n.right));
        };

        return heightRec(node);
    }

    depth(value) {
        let depth = 0;
        let current = this.root;
        while (current) {
            if (value === current.data) return depth;
            current = value < current.data ? current.left : current.right;
            depth++;
        }
        return null;
    }

    isBalanced(node = this.root) {
        const check = (n) => {
            if (!n) return 0;
            const left = check(n.left);
            if (left === -1) return -1;
            const right = check(n.right);
            if (right === -1) return -1;
            if (Math.abs(left - right) > 1) return -1;
            return Math.max(left, right) + 1;
        };
        return check(node) !== -1;
    }

    rebalance() {
        const values = [];
        this.inOrderForEach((node) => values.push(node.data));
        this.root = this.buildTree(values);
    }
}

module.exports = Tree;
