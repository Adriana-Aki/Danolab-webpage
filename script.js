document.addEventListener('DOMContentLoaded', function() {
    console.log('Web page loaded successfully!');

    const header = document.querySelector('h1');
    if (header) {
        header.addEventListener('click', function() {
            header.style.color = header.style.color === 'blue' ? '' : 'blue';
        });
    }
});