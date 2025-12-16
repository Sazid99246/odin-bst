const Tree = require('./Tree');
const prettyPrint = require('./prettyPrint');

const randomArray = (size = 15) =>
    Array.from({ length: size }, () => Math.floor(Math.random() * 100));

const tree = new Tree(randomArray());

console.log('Balanced:', tree.isBalanced());

console.log('Level order:');
tree.levelOrderForEach((n) => console.log(n.data));

console.log('Pre order:');
tree.preOrderForEach((n) => console.log(n.data));

console.log('Post order:');
tree.postOrderForEach((n) => console.log(n.data));

console.log('In order:');
tree.inOrderForEach((n) => console.log(n.data));

// Unbalance tree
[101, 120, 130, 150].forEach((n) => tree.insert(n));

console.log('Balanced after insert:', tree.isBalanced());
prettyPrint(tree.root);

// Rebalance
tree.rebalance();

console.log('Balanced after rebalance:', tree.isBalanced());
prettyPrint(tree.root);
