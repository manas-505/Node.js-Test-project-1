const API = "http://localhost:3000/items";

// Load Items
async function loadItems() {
  const res = await fetch(API);
  const items = await res.json();

  const container = document.getElementById("items");
  container.innerHTML = "";

  items.forEach(item => {
    container.innerHTML += `
      <div class="item">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <p>Price: ${item.price}</p>
        <p>Quantity: ${item.quantity}</p>
        <button onclick="buyItem(${item.id},1)">Buy 1</button>
        <button onclick="buyItem(${item.id},2)">Buy 2</button>
        <button onclick="buyItem(${item.id},3)">Buy 3</button>
      </div>
    `;
  });
}

// Add Item
async function addItem() {
  const data = {
    name: name.value,
    description: description.value,
    price: price.value,
    quantity: quantity.value
  };

  await fetch(API + "/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  loadItems();
}

// Buy Item
async function buyItem(id, count) {
  await fetch(API + "/buy", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, count })
  });

  loadItems();
}

loadItems();
