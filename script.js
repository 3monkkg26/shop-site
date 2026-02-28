document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.parentElement.querySelector('h2').textContent;
        const price = this.parentElement.querySelector('.price').textContent;
        alert(`Added \"${productName}\" ${price} to your cart!`);
        this.textContent = 'Added ✓';
        this.disabled = true;
        setTimeout(() => {
            this.textContent = 'Add to Cart';
            this.disabled = false;
        }, 2000);
    });
});

console.log('Shop site loaded successfully!');