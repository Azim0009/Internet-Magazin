const product = JSON.parse(localStorage.getItem('selected'))

const info = document.querySelector('.info')

info.innerHTML = `
        <img src="${product.image}" class="image">
        <div class="sect1">
            <p class="pName">${product.productName}</p>
            <p class="pFound">by ${product.founded}</p>
            <p class="pPrice">$${product.price}</p>
            <p class="pAbout">${product.about}</p>
            <button class="btnAdd">ADD TO CART</button>
        </div>`

const btnAdd = info.querySelector('.btnAdd')
const size6 = document.querySelector('.size6')
const cartModal = document.querySelector('.cartModal')

btnAdd.onclick = () => {
    cartModal.innerHTML = `
    <button class="closeModal">❌</button>
        <h2 class="cartName">Your Bag</h2>
        <div class="cardDiv">
        <img src="${product.image}" class="imagesC">
        <div>
        <div class="del">
        <p class="prodName">${product.productName}</p>
        <button class="btnDelete">❌</button>
        </div>
        <p class="cardPrice">$${product.price}</p>
        <div class="count">
        <p class="plus">+</p>
        <p class="num">0</p>
        <p class="minus">-</p>
        </div>
        </div>
        </div>
        <p class="total">Total: <span class="tPrice">$${product.price}</span></p>
        <button class="chek">CHECKOUT</button>`;
    cartModal.showModal();

    const closeBtn = cartModal.querySelector('.closeModal');
    closeBtn.onclick = () => cartModal.close();

    const deleteBtn = cartModal.querySelector('.btnDelete');
    const cardDiv = cartModal.querySelector('.cardDiv');
    const total = cartModal.querySelector('.total');

    deleteBtn.onclick = () => {
        cardDiv.remove();
    };
}