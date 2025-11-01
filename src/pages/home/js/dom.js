import { getProducts, url } from "./api.js";

const box2 = document.querySelector(".sect2");
const search = document.querySelector(".search");

export function showProducts(products) {
  box2.innerHTML = "";
  products.forEach((product) => {
    let container = document.createElement("div");
    container.innerHTML = `
        <div class="dImg">
        <img src="${product.image}" class="image">
        <button class="btnHover">Info</button>
        </div>
        <p class="pName">${product.productName}</p>
        <p class="pPrice">$${product.price}</p>`;

    container.style.marginBottom = "50px";
    container.style.border = "1px solid gray";
    container.style.padding = "20px 10px";
    container.style.borderRadius = "6px";
    container.style.boxShadow = "0px 0px 10px gray";

    box2.append(container);

    const btnInfo = container.querySelector(".btnHover");
    btnInfo.addEventListener("click", () => {
      localStorage.setItem("selected", JSON.stringify(product));
      window.location = "../productsPage/product.html";
    });
  });
}

const slider = document.querySelector(".inpSlider");
const priceVal = document.querySelector(".priceVal");
const category = document.querySelector(".category");
const all = document.querySelector(".all");

slider.addEventListener("input", function () {
  priceVal.textContent = slider.value;
});

search.oninput = async () => {
  const value = search.value;
  try {
    const { data } = await axios.get(`${url}?productName=${value}`);
    showProducts(data);
  } catch (error) {
    console.error(error);
  }
};

export function showCategories(categories) {
  categories.forEach((categor) => {
    let container = document.createElement("div");
    container.innerHTML = `
        <button class="btncat">${categor.name}</button>`;

    const btncat = container.querySelector(".btncat");

    btncat.onclick = async () => {
      const value = categor.id
      try {
          let response = await axios.get(`${url}?categoryId=${value}`)
          showProducts(response.data)
      } catch (error) {
          console.error(error);
      }
    };
    category.append(container);
  });
}

all.onclick = async () => {
    try {
        getProducts()
    } catch (error) {
        console.error(error);
    }
}
