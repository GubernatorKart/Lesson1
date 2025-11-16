const cart = () => {
    const cartBnt = document.getElementById('cart');
    const cartModal = document.querySelector('.cart');
    const cartCloseBnt = document.querySelector('.cart-close');

    const openCart = () => {
        cartModal.style.display = 'flex'
    }

    const closeCart = () => {
        cartModal.style.display = ''
    }

    cartBnt.addEventListener('click', openCart);
    cartCloseBnt.addEventListener('click', closeCart);

    console.log(cartCloseBnt);
}

export default cart