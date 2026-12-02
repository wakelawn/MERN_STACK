const publicKey = "";
const serviceId = "";
const templateId = "";

let cart = [];
const items = document.querySelectorAll(".item");
const cartTable = document.getElementById("cart-items");
const total = document.getElementById("total");
const form = document.querySelector(".booking");
const message = document.getElementById("message");
const bookButton = form.querySelector("button");

function showCart() {
  cartTable.innerHTML = "";
  let amount = 0;

  for (let i = 0; i < cart.length; i++) {
    const row = document.createElement("tr");
    const number = document.createElement("td");
    const name = document.createElement("td");
    const price = document.createElement("td");

    number.textContent = i + 1;
    name.textContent = cart[i].name;
    price.textContent = "₹" + cart[i].price.toFixed(2);

    row.appendChild(number);
    row.appendChild(name);
    row.appendChild(price);
    cartTable.appendChild(row);
    amount = amount + cart[i].price;
  }

  if (cart.length === 0) {
    cartTable.innerHTML = '<tr><td colspan="3">No added items</td></tr>';
  }

  total.textContent = "₹" + amount.toFixed(2);
}

items.forEach(function (item) {
  const button = item.querySelector("button");

  button.addEventListener("click", function () {
    const name = item.dataset.name;
    let index = -1;
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].name === name) {
        index = i;
        break;
      }
    }

    if (index === -1) {
      cart.push({ name: name, price: Number(item.dataset.price) });
      button.textContent = "Remove Now ⊖";
      button.classList.add("remove");
    } else {
      cart.splice(index, 1);
      button.textContent = "Add Items ⊕";
      button.classList.remove("remove");
    }

    message.textContent = "";
    showCart();
  });
});

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  message.textContent = "";

  if (cart.length === 0) {
    message.textContent = "Please add items to the cart first.";
    return;
  }

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !email || !phone) {
    message.textContent = "Please fill in all your details.";
    return;
  }

  if (!publicKey || !serviceId || !templateId) {
    message.textContent = "Email confirmation is not set up yet. Please try again later.";
    return;
  }

  bookButton.disabled = true;
  bookButton.textContent = "Booking...";
  items.forEach(function (item) {
    item.querySelector("button").disabled = true;
  });

  let serviceText = "";
  for (let i = 0; i < cart.length; i++) {
    if (i > 0) {
      serviceText = serviceText + "\n";
    }
    serviceText = serviceText + cart[i].name + " - ₹" + cart[i].price.toFixed(2);
  }

  try {
    await emailjs.send(serviceId, templateId, {
      name: name,
      email: email,
      phone: phone,
      services: serviceText,
      total: total.textContent
    }, { publicKey: publicKey });

    message.textContent = "Thank you For Booking the Service We will get back to you soon!";
    cart = [];
    showCart();
    form.reset();
    items.forEach(function (item) {
      const button = item.querySelector("button");
      button.textContent = "Add Items ⊕";
      button.classList.remove("remove");
    });
  } catch (error) {
    message.textContent = "Could not send the confirmation email. Please try again.";
  } finally {
    bookButton.disabled = false;
    bookButton.textContent = "Book Now";
    items.forEach(function (item) {
      item.querySelector("button").disabled = false;
    });
  }
});
const newsletter = document.getElementById("newsletter-form");
const newsText = document.getElementById("newsletter-message");

newsletter.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = newsletter.elements.fullName.value.trim();
  const email = newsletter.elements.email.value.trim();

  if (!name || !email) {
    newsText.textContent = "Please enter your full name and email.";
    return;
  }

  try {
    localStorage.setItem("newsletter", JSON.stringify({ name: name, email: email }));
    newsText.textContent = "Your interest is saved in this browser. Newsletter emails are not set up yet.";
    newsletter.reset();
  } catch (error) {
    newsText.textContent = "Could not save your details. Please try again.";
  }
});
