let inventory = [
  { name: "Laptop", quantity: 5 },
  { name: "Phone", quantity: 10 },
  { name: "Headphones", quantity: 7 }
];

function displayInventory() {
  console.log(" Current Inventory:");
  inventory.forEach(item => {
    console.log(`- ${item.name}: ${item.quantity}`);
  });
  console.log("---------------------------");
}


function addProduct(name, quantity) {
  inventory.push({ name, quantity });
  console.log(` Product added: ${name} (${quantity})`);
  displayInventory();
}

function removeProduct(name) {
  const index = inventory.findIndex(item => item.name === name);
  if (index !== -1) {
    inventory.splice(index, 1);
    console.log(`Product removed: ${name}`);
  } else {
    console.log(` Product not found: ${name}`);
  }
  displayInventory();
}

displayInventory();


addProduct("Tablet", 8);
removeProduct("Phone");
