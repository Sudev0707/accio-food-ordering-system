const menuContainer = document.getElementById("menu-container");
let menuData = [];

async function getMenu() {
    try {
        const response = await fetch(
            "https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json"
        );

        const data = await response.json();

        menuData = data;
        displayMenu(data);

        return data;

    } catch (error) {
        console.error("Error fetching menu:", error);
    }
}

function displayMenu(items) {
    menuContainer.innerHTML = "";

    items.forEach((item) => {
        menuContainer.innerHTML += `
            <div class="card">
            <div class="card-img">
                <img src="${item.imgSrc}" alt="${item.name}">
            </div>
                
                <div class="card-info">
                    <div>
                        <h3>${item.name}</h3>
                        <p>$${item.price}</p>
                    </div>

                    <button>+</button>
                </div>
            </div>
        `;
    });
}

function TakeOrder() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const burgers = [];

                for (let i = 0; i < 3; i++) {
                    const randomIndex =
                        Math.floor(Math.random() * menuData.length);
                    burgers.push(menuData[randomIndex]);
                }
                resolve({ burgers });
            } catch (error) {
                reject(error);
            }
        }, 2500);
    });
}

function orderPrep() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                order_status: true,
                paid: false
            })
        }, 1500);
    });
}

function payOrder() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                order_status: true,
                paid: true
            });
        }, 1000);

    });
}
function thankyouFnc() {
    alert("Thank you for eating with us today!");
}
window.onload = async () => {

    try {
        await getMenu();
        const order = await TakeOrder();
        console.log("Order Received:", order);
        const prepStatus = await orderPrep();
        console.log("Order Status:", prepStatus);
        const paymentStatus = await payOrder();
        console.log("Payment Status:", paymentStatus);
        if (paymentStatus.paid) {
            thankyouFnc();
        }

    } catch (error) {
        console.error(error);
    }
};

const menuBtn = document.getElementById("menu-btn");
const sidebar = document.querySelector(".sidebar");

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");
});