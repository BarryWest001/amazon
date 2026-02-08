export const cart =

    localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) :
        [
            {
                productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity: 2,
            },
            {
                productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
                quantity: 4,
            }
            , {
                productId: '83d4ca15-0f35-48f5-b7a3-1ea210004f2e',
                quantity: 3,
            }
        ];

function saveToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart(productId) {
    const existingItem = cart.find(item => item.productId === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ productId: productId, quantity: 1 });
    };
    saveToStorage();
}

export function deleteFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.productId === productId);
    if (itemIndex !== -1) {
        cart.splice(itemIndex, 1);
    };
    saveToStorage();

}

export function getCartQuantity() {
    let total = 0;

    cart.forEach(item => {
        total += item.quantity;
    });

    return total;
}