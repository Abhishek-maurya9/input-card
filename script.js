let inp = document.querySelector("form");
let cardsContainer = document.querySelector(".cards");
let userName = document.querySelector("#name");
let bio = document.querySelector("#bio");
let pic = document.querySelector("#pic");
let role = document.querySelector("#role");

const userManager = {
    users: [],

    init: function () {
        inp.addEventListener("submit", this.submitForm.bind(this));
    },

    submitForm: function (e) {
        e.preventDefault();
        this.addUser();
    },

    addUser: function () {
        this.users.push({
            userName: userName.value,
            bio: bio.value,
            role: role.value,
            pic: pic.value
        });

        inp.reset();
        this.renderUi();
    },

    renderUi: function () {
        cardsContainer.textContent = "";

        this.users.forEach((user, index) => {

            let card = document.createElement("div");
            card.classList.add("card");

            // DELETE on click
            card.addEventListener("click", () => {
                this.deleteUser(index);
            });

            let img = document.createElement("img");
            img.src = user.pic;

            let h3 = document.createElement("h3");
            h3.textContent = user.userName;

            let roleP = document.createElement("p");
            roleP.classList.add("role");
            roleP.textContent = user.role;

            let bioP = document.createElement("p");
            bioP.classList.add("bio");
            bioP.textContent = user.bio;

            card.appendChild(img);
            card.appendChild(h3);
            card.appendChild(roleP);
            card.appendChild(bioP);

            cardsContainer.appendChild(card);
        });
    },

    deleteUser: function (index) {
        this.users.splice(index, 1);  // remove user from array
        this.renderUi();              // re-render UI
    }
};

userManager.init();
