```javascript
/* =========================================
   TATI KUSMIATI KULINER
   SCRIPT.JS
   ========================================= */


/* =========================================
   DATA SLIDER
   ========================================= */

const slides = [

    {
        image:
            "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",

        title:
            "Soto Banyumas"
    },

    {
        image:
            "https://images.unsplash.com/photo-1498579397066-22750a3cb424?auto=format&fit=crop&w=1200&q=85",

        title:
            "Jasuke"
    },

    {
        image:
            "https://images.unsplash.com/photo-1625398407796-82650a8c135f?auto=format&fit=crop&w=1200&q=85",

        title:
            "Paket Gorengan"
    }

];


let currentSlide = 0;


/* =========================================
   ELEMENT SLIDER
   ========================================= */

const heroImage =
    document.getElementById("heroImage");

const slideTitle =
    document.getElementById("slideTitle");

const slideNumber =
    document.getElementById("slideNumber");

const sliderDots =
    document.getElementById("sliderDots");

const prevSlide =
    document.getElementById("prevSlide");

const nextSlide =
    document.getElementById("nextSlide");


/* =========================================
   CREATE SLIDER DOTS
   ========================================= */

function createDots() {

    sliderDots.innerHTML = "";

    slides.forEach((slide, index) => {

        const dot =
            document.createElement("button");

        dot.classList.add("dot");

        dot.setAttribute(
            "aria-label",
            `Slide ${index + 1}`
        );

        if (index === currentSlide) {

            dot.classList.add("active");

        }

        dot.addEventListener(
            "click",
            () => {

                currentSlide = index;

                showSlide();

            }
        );

        sliderDots.appendChild(dot);

    });

}


/* =========================================
   SHOW SLIDE
   ========================================= */

function showSlide() {

    const slide =
        slides[currentSlide];


    /*
       Fade image
    */

    heroImage.style.opacity = "0";


    setTimeout(() => {

        heroImage.src =
            slide.image;

        heroImage.alt =
            slide.title;

        slideTitle.textContent =
            slide.title;

        slideNumber.textContent =
            String(currentSlide + 1)
                .padStart(2, "0");

        heroImage.style.opacity = "1";

    }, 180);


    /*
       Update dots
    */

    document
        .querySelectorAll(".dot")
        .forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === currentSlide
            );

        });

}


/* =========================================
   NEXT SLIDE
   ========================================= */

function goNext() {

    currentSlide++;

    if (
        currentSlide >=
        slides.length
    ) {

        currentSlide = 0;

    }

    showSlide();

}


/* =========================================
   PREVIOUS SLIDE
   ========================================= */

function goPrevious() {

    currentSlide--;

    if (currentSlide < 0) {

        currentSlide =
            slides.length - 1;

    }

    showSlide();

}


/* =========================================
   SLIDER BUTTON
   ========================================= */

nextSlide.addEventListener(
    "click",
    goNext
);


prevSlide.addEventListener(
    "click",
    goPrevious
);


/* =========================================
   AUTO SLIDER
   ========================================= */

let sliderInterval =
    setInterval(
        goNext,
        5000
    );


/*
   Pause slider when mouse
   is over slider
*/

const slider =
    document.querySelector(".slider");


slider.addEventListener(
    "mouseenter",
    () => {

        clearInterval(
            sliderInterval
        );

    }
);


slider.addEventListener(
    "mouseleave",
    () => {

        sliderInterval =
            setInterval(
                goNext,
                5000
            );

    }
);


createDots();
showSlide();


/* =========================================
   SEARCH MENU
   ========================================= */

const searchInput =
    document.getElementById(
        "searchInput"
    );

const foodCards =
    document.querySelectorAll(
        ".food-card"
    );

const emptySearch =
    document.getElementById(
        "emptySearch"
    );


searchInput.addEventListener(
    "input",
    function () {

        const keyword =
            this.value
                .toLowerCase()
                .trim();


        let visibleCards = 0;


        foodCards.forEach(card => {

            const name =
                card.dataset.name
                    .toLowerCase();

            const description =
                card
                    .querySelector("p")
                    .textContent
                    .toLowerCase();


            const match =
                name.includes(keyword) ||
                description.includes(keyword);


            if (match) {

                card.style.display =
                    "";

                visibleCards++;

            } else {

                card.style.display =
                    "none";

            }

        });


        /*
           Show message when
           nothing found
        */

        if (
            visibleCards === 0 &&
            keyword !== ""
        ) {

            emptySearch.style.display =
                "block";

        } else {

            emptySearch.style.display =
                "none";

        }

    }
);


/* =========================================
   CART
   ========================================= */

let cart =
    JSON.parse(
        localStorage.getItem(
            "tataiCart"
        )
    ) || [];


/* =========================================
   CART ELEMENTS
   ========================================= */

const cartButton =
    document.getElementById(
        "cartButton"
    );

const cartDrawer =
    document.getElementById(
        "cartDrawer"
    );

const closeCart =
    document.getElementById(
        "closeCart"
    );

const overlay =
    document.getElementById(
        "overlay"
    );

const cartItems =
    document.getElementById(
        "cartItems"
    );

const cartTotal =
    document.getElementById(
        "cartTotal"
    );

const cartCount =
    document.getElementById(
        "cartCount"
    );

const checkout =
    document.getElementById(
        "checkout"
    );


/* =========================================
   OPEN CART
   ========================================= */

function openCart() {

    cartDrawer.classList.add(
        "open"
    );

    overlay.classList.add(
        "show"
    );

    document.body.classList.add(
        "no-scroll"
    );

}


/* =========================================
   CLOSE CART
   ========================================= */

function closeCartDrawer() {

    cartDrawer.classList.remove(
        "open"
    );

    overlay.classList.remove(
        "show"
    );

    document.body.classList.remove(
        "no-scroll"
    );

}


cartButton.addEventListener(
    "click",
    openCart
);


closeCart.addEventListener(
    "click",
    closeCartDrawer
);


overlay.addEventListener(
    "click",
    closeCartDrawer
);


/* =========================================
   ADD TO CART
   ========================================= */

document
    .querySelectorAll(".add-cart")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const name =
                    button.dataset.name;

                const price =
                    Number(
                        button.dataset.price
                    );


                const existing =
                    cart.find(
                        item =>
                            item.name === name
                    );


                if (existing) {

                    existing.quantity++;

                } else {

                    cart.push({

                        name: name,

                        price: price,

                        quantity: 1

                    });

                }


                saveCart();

                updateCart();

                showToast(
                    `${name} ditambahkan ke keranjang`
                );

            }
        );

    });


/* =========================================
   SAVE CART
   ========================================= */

function saveCart() {

    localStorage.setItem(
        "tataiCart",
        JSON.stringify(cart)
    );

}


/* =========================================
   UPDATE CART
   ========================================= */

function updateCart() {

    cartItems.innerHTML = "";


    /*
       Empty cart
    */

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <p>
                    🛒
                </p>

                <span>
                    Keranjang masih kosong.
                </span>

            </div>

        `;

        cartTotal.textContent =
            "Rp0";

        cartCount.textContent =
            "0";

        return;

    }


    let total = 0;

    let totalQuantity = 0;


    cart.forEach(
        (item, index) => {

            total +=
                item.price *
                item.quantity;

            totalQuantity +=
                item.quantity;


            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "cart-row";


            row.innerHTML = `

                <div>

                    <h4>
                        ${item.name}
                    </h4>

                    <small>
                        ${formatRupiah(item.price)}
                        ×
                        ${item.quantity}
                    </small>

                </div>


                <div>

                    <strong>
                        ${formatRupiah(
                            item.price *
                            item.quantity
                        )}
                    </strong>

                    <br>

                    <button
                        class="remove"
                        data-index="${index}"
                    >
                        Hapus
                    </button>

                </div>

            `;


            cartItems.appendChild(row);

        }
    );


    /*
       Update total
    */

    cartTotal.textContent =
        formatRupiah(total);


    /*
       Update cart badge
    */

    cartCount.textContent =
        totalQuantity;


    /*
       Remove buttons
    */

    document
        .querySelectorAll(".remove")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const index =
                        Number(
                            button.dataset.index
                        );


                    cart.splice(
                        index,
                        1
                    );


                    saveCart();

                    updateCart();

                }
            );

        });

}


/* =========================================
   FORMAT RUPIAH
   ========================================= */

function formatRupiah(number) {

    return new Intl.NumberFormat(
        "id-ID",
        {

            style: "currency",

            currency: "IDR",

            maximumFractionDigits: 0

        }
    ).format(number);

}


/* =========================================
   INITIAL CART
   ========================================= */

updateCart();


/* =========================================
   CHECKOUT WHATSAPP
   ========================================= */

checkout.addEventListener(
    "click",
    () => {

        if (
            cart.length === 0
        ) {

            showToast(
                "Keranjang masih kosong."
            );

            return;

        }


        let message =
            "Halo kak!! aku mau pesan nih menu makanan di resto ini ya...\n\n";


        let total = 0;


        cart.forEach(item => {

            const subtotal =
                item.price *
                item.quantity;


            total += subtotal;


            message +=
                `🍽️ ${item.name}\n` +
                `Jumlah: ${item.quantity}\n` +
                `Harga: ${formatRupiah(subtotal)}\n\n`;

        });


        message +=
            `💰 Total: ${formatRupiah(total)}\n\n`;


        message +=
            "Terima kasih kak! 😊";


        const whatsappURL =
            "https://wa.me/6282118856097?text=" +
            encodeURIComponent(
                message
            );


        window.open(
            whatsappURL,
            "_blank"
        );

    }
);


/* =========================================
   TOAST
   ========================================= */

const toast =
    document.getElementById(
        "toast"
    );


let toastTimer;


function showToast(message) {

    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );

}


/* =========================================
   PROMO BUTTON
   ========================================= */

const promoButton =
    document.getElementById(
        "promoButton"
    );


promoButton.addEventListener(
    "click",
    () => {

        /*
           Add promo products
           to cart
        */

        const promoItems = [

            {
                name:
                    "Paket Promo Nusantara",

                price:
                    45000,

                quantity:
                    1
            }

        ];


        promoItems.forEach(
            promo => {

                const existing =
                    cart.find(
                        item =>
                            item.name ===
                            promo.name
                    );


                if (existing) {

                    existing.quantity++;

                } else {

                    cart.push(
                        promo
                    );

                }

            }
        );


        saveCart();

        updateCart();

        openCart();

        showToast(
            "Promo ditambahkan ke keranjang!"
        );

    }
);


/* =========================================
   LANGUAGE
   ========================================= */

const language =
    document.getElementById(
        "language"
    );


const translations = {

    id: {

        home:
            "Home",

        menu:
            "Menu",

        about:
            "About",

        promo:
            "Promo",

        gallery:
            "Gallery",

        contact:
            "Contact",

        search:
            "Cari makanan..."

    },


    en: {

        home:
            "Home",

        menu:
            "Menu",

        about:
            "About",

        promo:
            "Promo",

        gallery:
            "Gallery",

        contact:
            "Contact",

        search:
            "Search food..."

    }

};


function changeLanguage(
    selectedLanguage
) {

    const text =
        translations[
            selectedLanguage
        ];


    /*
       Navigation
    */

    const links =
        document.querySelectorAll(
            ".nav-links a"
        );


    links[0].textContent =
        text.home;

    links[1].textContent =
        text.menu;

    links[2].textContent =
        text.about;

    links[3].textContent =
        text.promo;

    links[4].textContent =
        text.gallery;

    links[5].textContent =
        text.contact;


    /*
       Search
    */

    searchInput.placeholder =
        text.search;


    /*
       Save language
    */

    localStorage.setItem(
        "tataiLanguage",
        selectedLanguage
    );

}


language.addEventListener(
    "change",
    () => {

        changeLanguage(
            language.value
        );

    }
);


/* =========================================
   LOAD SAVED LANGUAGE
   ========================================= */

const savedLanguage =
    localStorage.getItem(
        "tataiLanguage"
    );


if (savedLanguage) {

    language.value =
        savedLanguage;

    changeLanguage(
        savedLanguage
    );

}


/* =========================================
   MOBILE NAVBAR
   ========================================= */

const menuToggle =
    document.getElementById(
        "menuToggle"
    );

const navContent =
    document.getElementById(
        "navContent"
    );


menuToggle.addEventListener(
    "click",
    () => {

        navContent.classList.toggle(
            "open"
        );

    }
);


/*
   Close mobile menu
   after clicking navigation
*/

document
    .querySelectorAll(
        ".nav-links a"
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navContent.classList.remove(
                    "open"
                );

            }
        );

    });


/* =========================================
   KEYBOARD ESC
   ========================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeCartDrawer();

            navContent.classList.remove(
                "open"
            );

        }

    }
);


/* =========================================
   IMAGE ERROR FALLBACK
   ========================================= */

document
    .querySelectorAll("img")
    .forEach(image => {

        image.addEventListener(
            "error",
            () => {

                image.style.background =
                    "#dfe7dc";

                image.style.objectFit =
                    "contain";

                image.alt =
                    "Gambar makanan";

            }
        );

    });


/* =========================================
   CONSOLE MESSAGE
   ========================================= */

console.log(
    "🌿 Tatai Kusmiati Kuliner website loaded successfully!"
);
```
