window.onload = function () {

    // =========================
    // LOGIN MODAL
    // =========================

    const loginBtn =
    document.querySelector(".login-btn");

    const modal =
    document.getElementById("loginModal");

    const closeBtn =
    document.querySelector(".close");

    const authBtn =
    document.getElementById("authBtn");

    const toggleAuth =
    document.getElementById("toggleAuth");

    const modalTitle =
    document.getElementById("modalTitle");

    let isLogin = true;

    if(loginBtn){

        loginBtn.onclick = () => {
            modal.style.display = "flex";
        }

    }

    if(closeBtn){

        closeBtn.onclick = () => {
            modal.style.display = "none";
        }

    }

    // SWITCH LOGIN/REGISTER

    if(toggleAuth){

        toggleAuth.onclick = () => {

            isLogin = !isLogin;

            if(isLogin){

                modalTitle.innerText = "Вход";

                authBtn.innerText = "Войти";

                toggleAuth.innerText =
                "Нет аккаунта? Регистрация";

            }
            else{

                modalTitle.innerText =
                "Регистрация";

                authBtn.innerText =
                "Создать аккаунт";

                toggleAuth.innerText =
                "Уже есть аккаунт? Вход";

            }

        }

    }

    // AUTH

    if(authBtn){

        authBtn.onclick = () => {

            const username =
            document.getElementById("username").value;

            const password =
            document.getElementById("password").value;

            let accounts =
            JSON.parse(localStorage.getItem("accounts"))
            || [];

            // REGISTER

            if(!isLogin){

                const userExists =
                accounts.find(acc =>
                acc.username == username);

                if(userExists){

                    alert("Такой логин уже существует!");

                    return;
                }

                accounts.push({
                    username,
                    password
                });

                localStorage.setItem(
                    "accounts",
                    JSON.stringify(accounts)
                );

                alert("Аккаунт создан!");

            }

            // LOGIN

            else{

                const user =
                accounts.find(acc =>
                acc.username == username &&
                acc.password == password);

                if(!user){

                    alert("Неверный логин или пароль");

                    return;
                }

                localStorage.setItem(
                    "currentUser",
                    username
                );
                let users =
                JSON.parse(localStorage.getItem("users"))
                || [];

                users = users.map(user => {
                
                    if(user.username == username){
                    
                        user.status = "online";
                    
                    }
                
                    return user;
                
                });

                localStorage.setItem(
                    "users",
                    JSON.stringify(users)
                );
                

                alert("Добро пожаловать!");

                modal.style.display = "none";

            }

        }

    }



    // =========================
    // CATEGORY CLICK
    // =========================

    const cards =
    document.querySelectorAll(".card");

    cards.forEach(card => {

        card.onclick = function(){

            const category =
            this.querySelector("h3").innerText;

            localStorage.setItem(
                "selectedCategory",
                category
            );

            window.location.href =
            "category.html";

        }

    });



    // =========================
    // CATEGORY TITLE
    // =========================

    const categoryTitle =
    document.getElementById("categoryTitle");

    if(categoryTitle){

        categoryTitle.innerText =
        localStorage.getItem("selectedCategory");

    }



    // =========================
    // SAVE FORM
    // =========================

    const saveBtn =
    document.getElementById("saveBtn");
    

    if(saveBtn){

        saveBtn.onclick = () => {
            const avatar =
                document.getElementById("avatar").value;
               
            const currentUser =
            localStorage.getItem("currentUser");

            if(!currentUser){

                alert("Сначала войдите!");

                return;
            }

            const name =
            document.getElementById("name").value;

            const age =
            document.getElementById("age").value;

            const university =
            document.getElementById("university").value;

            const experience =
            document.getElementById("experience").value;

            const about =
            document.getElementById("about").value;

            const category =
            localStorage.getItem("selectedCategory");

            let users =
            JSON.parse(localStorage.getItem("users"))
            || [];

            users.push({
                username:currentUser,
                
                
                avatar,
                name,
                age,
                university,
                experience,
                about,
                category,
                status:"online"
            });

            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );

            alert("Анкета сохранена!");
            

            showUsers();

        }

    }



    // =========================
    // SHOW USERS
    // =========================

    function showUsers(){

        const usersList =
        document.getElementById("usersList");

        if(!usersList) return;

        const currentUser =
        localStorage.getItem("currentUser");

        let users =
        JSON.parse(localStorage.getItem("users"))
        || [];

        usersList.innerHTML = "";

        users.forEach((user,index) => {

            usersList.innerHTML += `

            <div class="user-card">
            <img
class="avatar"
src="${user.avatar}">

                <h3>${user.name}</h3>

                <p>Возраст:
                ${user.age}</p>

                <p>Университет:
                ${user.university}</p>

                <p>Опыт:
                ${user.experience}</p>

                <p>${user.about}</p>

                <p>Хобби:
                ${user.category}</p>
                <p class="status
                ${user.status == "online"
                ? "online"
                : "offline"}">

                ${user.status}

                    </p>

                <p>User:
                ${user.username}</p>
                <div class="action-buttons">

<button
class="like-btn"
onclick="likeUser(${index})">

❤ Like

</button>

<button
class="friend-btn"
onclick="addFriend('${user.username}')">

➕ Friend

</button>

</div>

                ${
                    user.username == currentUser
                    ?

                    `<button
                    class="delete-btn"
                    onclick="deleteUser(${index})">
                    Удалить
                    </button>`

                    :

                    ""

                }

            </div>

            `;

        });

    }

    showUsers();



    // =========================
    // PROFILE
    // =========================

    const profileBox =
    document.getElementById("profileBox");

    if(profileBox){

        const currentUser =
        localStorage.getItem("currentUser");

        profileBox.innerHTML = `

        <h2>${currentUser}</h2>

        <button onclick="logout()"
        class="delete-btn">

        Выйти

        </button>

        `;

    }

}



// =========================
// DELETE USER
// =========================

function deleteUser(index){

    let users =
    JSON.parse(localStorage.getItem("users"))
    || [];

    users.splice(index,1);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    location.reload();

}



// =========================
// LOGOUT
// =========================

function logout(){

    const currentUser =
    localStorage.getItem("currentUser");

    let users =
    JSON.parse(localStorage.getItem("users"))
    || [];

    users = users.map(user => {

        if(user.username == currentUser){

            user.status = "offline";

        }

        return user;

    });

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    localStorage.removeItem("currentUser");

    location.href = "index.html";

}
// =========================
// CHAT
// =========================

const sendBtn =
document.getElementById("sendBtn");

if(sendBtn){

    sendBtn.onclick = () => {

        const currentUser =
        localStorage.getItem("currentUser");

        if(!currentUser){

            alert("Сначала войдите!");

            return;
        }

        const input =
        document.getElementById("chatInput");

        const text = input.value;

        if(text.trim() == "") return;

        let messages =
        JSON.parse(localStorage.getItem("messages"))
        || [];

        messages.push({
            user:currentUser,
            text:text
        });

        localStorage.setItem(
            "messages",
            JSON.stringify(messages)
        );

        input.value = "";

        showMessages();

    }

}



// =========================
// SHOW MESSAGES
// =========================

function showMessages(){

    const chatBox =
    document.getElementById("chatBox");

    if(!chatBox) return;

    let messages =
    JSON.parse(localStorage.getItem("messages"))
    || [];

    chatBox.innerHTML = "";

    messages.forEach(msg => {

        chatBox.innerHTML += `

        <div class="message">

            <h4>${msg.user}</h4>

            <p>${msg.text}</p>

        </div>

        `;

    });

}

showMessages();
// =========================
// SEARCH
// =========================

const searchInput =
document.getElementById("searchInput");

if(searchInput){

    searchInput.oninput = () => {

        const value =
        searchInput.value.toLowerCase();

        const cards =
        document.querySelectorAll(".user-card");

        cards.forEach(card => {

            const text =
            card.innerText.toLowerCase();

            if(text.includes(value)){

                card.style.display = "block";

            }
            else{

                card.style.display = "none";

            }

        });

    }

}
// =========================
// LIKE SYSTEM
// =========================

function likeUser(index){

    let likes =
    JSON.parse(localStorage.getItem("likes"))
    || [];

    likes.push(index);

    localStorage.setItem(
        "likes",
        JSON.stringify(likes)
    );
        let notifications =
    JSON.parse(localStorage.getItem("notifications"))
    || [];

    notifications.push({
        text:"Кто-то поставил лайк!"
    });

    localStorage.setItem(
        "notifications",
        JSON.stringify(notifications)
    );

    alert("Лайк поставлен!");

}



// =========================
// FRIEND SYSTEM
// =========================

function addFriend(username){

    const currentUser =
    localStorage.getItem("currentUser");

    if(!currentUser){

        alert("Сначала войдите!");

        return;
    }

    let friends =
    JSON.parse(localStorage.getItem("friends"))
    || [];

    friends.push({
        owner:currentUser,
        friend:username
    });

    localStorage.setItem(
        "friends",
        JSON.stringify(friends)
    );
    let notifications =
    JSON.parse(localStorage.getItem("notifications"))
    || [];

    notifications.push({
        text:username + " добавлен в друзья!"
    });

    localStorage.setItem(
        "notifications",
        JSON.stringify(notifications)
    );

    alert(username + " добавлен в друзья!");

}
// =========================
// ADMIN PANEL
// =========================

const adminUsers =
document.getElementById("adminUsers");

if(adminUsers){

    let users =
    JSON.parse(localStorage.getItem("users"))
    || [];

    let accounts =
    JSON.parse(localStorage.getItem("accounts"))
    || [];

    // STATS

    document.getElementById("usersCount")
    .innerText = accounts.length;

    document.getElementById("formsCount")
    .innerText = users.length;

    // USERS

    users.forEach((user,index) => {

        adminUsers.innerHTML += `

        <div class="user-card">

            <img
            class="avatar"
            src="${user.avatar}">

            <h3>${user.name}</h3>

            <p>${user.username}</p>

            <p>${user.category}</p>

            <button
            class="delete-btn"
            onclick="adminDeleteUser(${index})">

            Удалить

            </button>

        </div>

        `;

    });

}



// =========================
// ADMIN DELETE USER
// =========================

function adminDeleteUser(index){

    let users =
    JSON.parse(localStorage.getItem("users"))
    || [];

    users.splice(index,1);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    location.reload();

}



// =========================
// CLEAR CHAT
// =========================

const clearChatBtn =
document.getElementById("clearChatBtn");

if(clearChatBtn){

    clearChatBtn.onclick = () => {

        localStorage.removeItem("messages");

        alert("Чат очищен!");

    }

}
// =========================
// THEME SYSTEM
// =========================

const themeBtn =
document.getElementById("themeBtn");

if(themeBtn){

    // saved theme

    const savedTheme =
    localStorage.getItem("theme");

    if(savedTheme == "light"){

        document.body.classList
        .add("light-mode");

        themeBtn.innerText = "☀";

    }

    // click

    themeBtn.onclick = () => {

        document.body.classList
        .toggle("light-mode");

        // save

        if(document.body.classList
        .contains("light-mode")){

            localStorage.setItem(
                "theme",
                "light"
            );

            themeBtn.innerText = "☀";

        }
        else{

            localStorage.setItem(
                "theme",
                "dark"
            );

            themeBtn.innerText = "🌙";

        }

    }

}
// =========================
// SHOW FRIENDS
// =========================

const friendsList =
document.getElementById("friendsList");

if(friendsList){

    const currentUser =
    localStorage.getItem("currentUser");

    let friends =
    JSON.parse(localStorage.getItem("friends"))
    || [];

    let users =
    JSON.parse(localStorage.getItem("users"))
    || [];

    // only my friends

    const myFriends =
    friends.filter(friend =>
    friend.owner == currentUser);

    friendsList.innerHTML = "";

    myFriends.forEach(friend => {

        const user =
        users.find(u =>
        u.username == friend.friend);

        if(user){

            friendsList.innerHTML += `

            <div class="user-card">

                <img
                class="avatar"
                src="${user.avatar}">

                <h3>${user.name}</h3>

                <p>${user.username}</p>

                <p>${user.category}</p>

                <p class="status
                ${user.status == "online"
                ? "online"
                : "offline"}">

                ${user.status}

                </p>

            </div>

            `;

        }

    });

}
// =========================
// NOTIFICATIONS
// =========================

const notifCount =
document.getElementById("notifCount");

if(notifCount){

    let notifications =
    JSON.parse(localStorage.getItem("notifications"))
    || [];

    notifCount.innerText =
    notifications.length;

}
// =========================
// BURGER MENU
// =========================

const burger =
document.getElementById("burger");

const navLinks =
document.querySelector(".nav-links");

if(burger){

    burger.onclick = () => {

        navLinks.classList.toggle("active");

    }

}
// =========================
// LOADER
// =========================

const loader =
document.getElementById("loader");

window.addEventListener("load", () => {

    setTimeout(() => {

        if(loader){

            loader.style.display = "none";

        }

    },1000);

});
// =========================
// SETTINGS
// =========================

const saveSettingsBtn =
document.getElementById("saveSettingsBtn");

if(saveSettingsBtn){

    saveSettingsBtn.onclick = () => {

        const currentUser =
        localStorage.getItem("currentUser");

        const newUsername =
        document.getElementById("newUsername").value;

        const newPassword =
        document.getElementById("newPassword").value;

        let accounts =
        JSON.parse(localStorage.getItem("accounts"))
        || [];

        accounts = accounts.map(acc => {

            if(acc.username == currentUser){

                if(newUsername){

                    acc.username =
                    newUsername;

                }

                if(newPassword){

                    acc.password =
                    newPassword;

                }

            }

            return acc;

        });

        localStorage.setItem(
            "accounts",
            JSON.stringify(accounts)
        );

        // update current user

        if(newUsername){

            localStorage.setItem(
                "currentUser",
                newUsername
            );

        }

        alert("Настройки сохранены!");

    }

}



// =========================
// DELETE ACCOUNT
// =========================

const deleteAccountBtn =
document.getElementById("deleteAccountBtn");

if(deleteAccountBtn){

    deleteAccountBtn.onclick = () => {

        const currentUser =
        localStorage.getItem("currentUser");

        let accounts =
        JSON.parse(localStorage.getItem("accounts"))
        || [];

        accounts =
        accounts.filter(acc =>
        acc.username != currentUser);

        localStorage.setItem(
            "accounts",
            JSON.stringify(accounts)
        );

        localStorage.removeItem("currentUser");

        alert("Аккаунт удален!");

        location.href = "index.html";

    }

}