fetch("./data/shop.json")
  .then(response => response.json())
  .then(data => {
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li>
          <img src="${product.img}" alt="${product.title}">
          <h6>${product.title}</h6>
          <p class="margin_01rem">${product.description}. Цена ${product.price} р.</p>
        </li>
      `)
    .join("");
  })
  .catch(error => console.error("Не удалось загрузить каталог товаров:", error));
