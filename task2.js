const event = {
    title: "JavaScript Workshop",
    location: "Tel Aviv",
    seats: 30,
};

Object.defineProperty(event, "internalCode", {
    value: "JS-2026",
    writable: false,
    enumerable: false,
    configurable: false,
});

console.log("Code:", event.internalCode);
console.log("Keys:", Object.keys(event));
for (const key in event) {
    console.log("Enumerated key:", key);
}
console.log("Descriptor:", Object.getOwnPropertyDescriptor(event, "internalCode"));
console.log("Change code:", Reflect.set(event, "internalCode", "NEW-CODE"));
console.log("Delete code:", Reflect.deleteProperty(event, "internalCode"));
console.log("Code after operations:", event.internalCode);

const nonExtensible = { name: "Anna", seats: 10 };
Object.preventExtensions(nonExtensible);
console.log("Extensible:", Object.isExtensible(nonExtensible));
console.log("Add property:", Reflect.set(nonExtensible, "room", "A"));
console.log("Change property:", Reflect.set(nonExtensible, "seats", 12));
console.log("Delete property:", Reflect.deleteProperty(nonExtensible, "name"));

const sealed = { name: "Alex", seats: 15 };
Object.seal(sealed);
console.log("Sealed:", Object.isSealed(sealed));
console.log("Change property:", Reflect.set(sealed, "seats", 20));
console.log("Add property:", Reflect.set(sealed, "room", "B"));
console.log("Delete property:", Reflect.deleteProperty(sealed, "name"));

const frozen = { name: "Maria", seats: 25 };
Object.freeze(frozen);
console.log("Frozen:", Object.isFrozen(frozen));
console.log("Change property:", Reflect.set(frozen, "seats", 30));
console.log("Add property:", Reflect.set(frozen, "room", "C"));
console.log("Delete property:", Reflect.deleteProperty(frozen, "name"));
