const nameInput = document.querySelector("#name"); // Input field for the name of the item being added
const addItemButton = document.querySelector("#addItem"); // "Add Item" button
addItemButton.addEventListener("click", addItem);
const removeFirstButton = document.querySelector("#removeFirst"); // "Remove First" button
removeFirstButton.addEventListener("click", removeFirstItem);
const clearListButton = document.querySelector("#clear"); // "Clear list" button
clearListButton.addEventListener("click", clearList);
const itemList = document.querySelector("#items"); // Item list
const counterText = document.querySelector("#counter"); // Number of the items in the list
const messageText = document.querySelector("#message"); // User message
showCounter();

function createRemoveItemButton() {
    // creates a remove button for a list item
    console.log("createRemoveItem");
    const removeItemButton = document.createElement("button");
    removeItemButton.textContent = "Remove";
    removeItemButton.addEventListener("click", removeItem);
    return removeItemButton;
}

function getCounter() {
    // returns the number of items in the list
    return itemList.childElementCount;
}

function showCounter() {
    // displays the number of items in the list
    counterText.textContent = `Items: ${getCounter()}`;
}

function showMessage(text = "") {
    // displays the user message
    messageText.textContent = text;
}

function addItem() {
    // callback function for "Add Item" button
    // adds to the list an item with specified name in the "Name" field
    // clears "Name" field and displays a corresponding message 
    // if name is empty just shows a message
    console.log("Add Item");
    const trimmedName = nameInput.value.trim();
    if (trimmedName === "") {
        showMessage("Enter an item name");
        return;
    }
    const item = document.createElement("li");
    item.setAttribute('name', trimmedName);
    item.textContent = trimmedName;
    item.append(createRemoveItemButton());
    itemList.append(item);
    nameInput.value = "";
    showMessage(`Item ${item.getAttribute("name")} appended`);
    showCounter();
}

function removeItem(e) {
    // callback function for "Remove" button
    // removes from the list the item containing the button
    // shows to the user a corresponding message
    console.log("Remove");
    const item = e.target.parentNode;
    item.remove();
    showMessage(`Item ${item.getAttribute("name")} removed`);
    showCounter();
};

function removeFirstItem() {
    // callback function for "Remove First" button
    // removes the first item from the list and shows a corresponding message to the user
    // if the list is empty just shows a message 
    console.log("Remove first");
    if (getCounter() === 0) {
        showMessage("Can't remove an item. The list is empty");
        return;
    }
    const firstItem = itemList.firstElementChild;
    firstItem.remove();
    showMessage(`Item ${firstItem.getAttribute("name")} removed`);
    showCounter();
}

function clearList() {
    // callback function for "Clear List" button
    // removes all the items from the list
    // shows the user the number of items removed
    console.log("Clear list");
    if (getCounter() === 0) {
        showMessage("The list is already empty");
        return;
    }
    const removedCount = getCounter();
    itemList.replaceChildren();
    showMessage(`The list cleared. ${removedCount} item(s) removed`);
    showCounter();
}
