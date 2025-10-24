
let groceryList = []; 

function addItem(item) {
  groceryList.push(item);
  console.log(` "${item}" added to your grocery list.`);
}

function viewList() {
  if (groceryList.length === 0) {
    console.log(" Your grocery list is empty.");
  } else {
    console.log(" Your Grocery List:");
    groceryList.forEach((item, index) => {
      console.log(`${index + 1}. ${item}`);
    });
  }
}

function removeItem(item) {
  const index = groceryList.indexOf(item);
  if (index !== -1) {
    groceryList.splice(index, 1);
    console.log(`"${item}" removed from your grocery list.`);
  } else {
    console.log(`"${item}" not found in the list.`);
  }
}


addItem("Apples");
addItem("Milk");
addItem("Bread");

viewList();

removeItem("Milk");

viewList();
