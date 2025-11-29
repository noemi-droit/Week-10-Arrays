// ---------------------------
// ARRAY TO STORE GROCERY ITEMS
// ---------------------------
let ingredients = []; // This array holds all the grocery items

// ---------------------------
// FUNCTION TO ADD MULTIPLE ITEMS VIA PROMPT
// ---------------------------
function promptItems() {
  // Ask how many items the user wants to add
  let count = parseInt(prompt("How many ingredients do you want to add?"));

  if (isNaN(count) || count <= 0) {
    alert("Please enter a valid number");
    return;
  }

  // Loop 'count' times to get items from the user
  for (let i = 0; i < count; i++) {
    let item = prompt(`Enter ingredient ${i + 1}:`).trim();
    if (item !== "") {
      // ADD ITEM TO ARRAY
      ingredients.push(item); // <-- array element added here
    }
  }

  // UPDATE THE BULLETED LIST
  renderList();
}

// ---------------------------
// FUNCTION TO REMOVE AN ITEM
// ---------------------------
function removeItem(index) {
  // REMOVE ITEM FROM ARRAY
  ingredients.splice(index, 1); // <-- array element removed here
  // UPDATE THE BULLETED LIST
  renderList();
}

// ---------------------------
// FUNCTION TO DISPLAY THE BULLETED LIST
// ---------------------------
function renderList() {
  // GET THE <ul> ELEMENT WHERE BULLETS WILL BE DISPLAYED
  const list = document.getElementById("groceryList");

  // CLEAR EXISTING LIST ITEMS
  list.innerHTML = "";

  // LOOP THROUGH ARRAY ELEMENTS TO CREATE BULLETS
  ingredients.forEach((item, index) => {
    // CREATE <li> ELEMENT FOR EACH ARRAY ELEMENT
    const li = document.createElement("li"); // <-- BULLET CREATED HERE
    li.textContent = item;                   // <-- ARRAY ELEMENT USED HERE

    // ADD A REMOVE BUTTON NEXT TO EACH BULLET
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.style.marginLeft = "10px";
    removeBtn.onclick = () => removeItem(index);

    li.appendChild(removeBtn); // Add button to the bullet
    list.appendChild(li);      // Add bullet to the <ul>
  });
}






