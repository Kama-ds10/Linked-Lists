import { LinkedList } from './LinkedList.js';

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log("Initial List:");
console.log(list.toString());

console.log("\n--- Testing Core Methods ---");
console.log("Size:", list.size());
console.log("Head:", list.head());
console.log("Tail:", list.tail());
console.log("Item at index 2:", list.at(2));
console.log("Contains 'cat':", list.contains("cat"));
console.log("Index of 'snake':", list.findIndex("snake"));

console.log("\n--- Testing Extra Credit ---");
list.insertAt(2, "goldfish", "rabbit");
console.log("After inserting at index 2:");
console.log(list.toString());

list.removeAt(3);
console.log("After removing index 3:");
console.log(list.toString());