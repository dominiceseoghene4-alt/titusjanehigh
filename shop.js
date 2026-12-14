
const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {
    button.addEventListener("click", function () {
        const product = this.dataset.product;

        const subject = encodeURIComponent(
            "School Store Product Enquiry"
        );

        const body = encodeURIComponent(
            `Hello Titusjane High School,\n\n` +
            `I am a parent interested in purchasing: ${product}.\n\n` +
            `Please provide the price and availability.\n\n` +
            `Parent's name:\n` +
            `Student's name:\n` +
            `Quantity:\n\nThank you.`
        );

        window.location.href =
            `mailto:titusjaneschool@gmail.com?subject=${subject}&body=${body}`;
    });
});
