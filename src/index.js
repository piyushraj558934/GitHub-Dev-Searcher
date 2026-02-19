const url = "https://api.github.com/users/";
const searchBtn = document.querySelector("#btn-search");
const input = document.querySelector("#input");
const card = document.querySelector("#user-card");
const error = document.querySelector("#error-msg");

const skeleton = document.querySelector("#skeleton");

const avatar = document.querySelector("#avatar");
const userName = document.querySelector("#name");
const userLink = document.querySelector("#user-link");
const date = document.querySelector("#date");
const bio = document.querySelector("#bio");
const repos = document.querySelector("#repos");
const followers = document.querySelector("#followers");
const following = document.querySelector("#following");

async function getUserData(username) {
    error.classList.add("hidden");
    card.classList.add("hidden");
    skeleton.classList.remove("hidden"); 

    try {
        const response = await fetch(url + username);
        const data = await response.json();

        setTimeout(() => {
            skeleton.classList.add("hidden");

            if (data.message === "Not Found") {
                error.classList.remove("hidden");
                card.classList.add("hidden");
            } else {
                error.classList.add("hidden");
                updateUI(data);
            }
        }, 800);

    } catch (e) {
        skeleton.classList.add("hidden");
        console.log("Error fetching data", e);
    }
}

function updateUI(data) {
    card.classList.remove("hidden");
    
    avatar.src = data.avatar_url;
    userName.innerText = data.name || data.login;
    userLink.innerText = `@${data.login}`;
    
    const dateSegment = data.created_at.split("T")[0].split("-");
    date.innerText = `Joined ${dateSegment[2]} ${dateSegment[1]} ${dateSegment[0]}`;
    
    bio.innerText = data.bio || "This profile has no bio";
    repos.innerText = data.public_repos;
    followers.innerText = data.followers;
    following.innerText = data.following;
    
    document.querySelector("#location").innerText = `📍 ${data.location || "Not Available"}`;
    document.querySelector("#twitter").innerText = `🐦 ${data.twitter_username || "Not Available"}`;
}

searchBtn.addEventListener("click", () => {
    if (input.value !== "") {
        getUserData(input.value);
    }
});

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && input.value !== "") {
        getUserData(input.value);
    }
});