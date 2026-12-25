// Saare users show karana
// filter karna har baar input krne pr
// show krna filtered users
const users = [
    {
        name: "Huzaifa",
        pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=900&fit=crop",
        bio: "Highly skilled Web Developer"
    },
    {
        name: "Ali",
        pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1000&q=90",
        bio: "Frontend Developer"
    },
    {
        name: "Ahmed",
        pic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1000&q=90",
        bio: "Full Stack Developer"
    },
    {
        name: "Sara",
        pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&q=90",
        bio: "UI/UX Designer"
    },
    {
        name: "Hamza",
        pic: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=1000&q=90",
        bio: "WordPress Developer"
    },
    {
        name: "Ayesha",
        pic: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=1000&q=90",
        bio: "Shopify Developer"
    },
    {
    name: "Khalid",
    pic: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=1000&q=90",
    bio: "Creative Frontend Developer"
},
{
    name: "Zain",
    pic: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=1000&q=90",
    bio: "Professional Graphic Designer"
},
{
    name: "Hassan",
    pic: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=1000&q=90",
    bio: "Full Stack JavaScript Developer"
},
{
    name: "Fatima",
    pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000&q=90",
    bio: "UI/UX and Product Designer"
},
{
    name: "Maham",
    pic: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000&q=90",
    bio: "WordPress and Shopify Developer"
},
{
    name: "Bilal",
    pic: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1000&q=90",
    bio: "Backend Developer | PHP & Laravel"
}
];

const inp = document.querySelector(".inp");
const cards = document.querySelector(".cards");
const noUsers = document.querySelector(".no-users");

function showUsers(arr) {

    cards.replaceChildren();

    if (arr.length === 0) {
        noUsers.classList.add("show");
        return;
    }

    noUsers.classList.remove("show");

    arr.forEach(user => {

        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = user.pic;
        img.classList.add("bg-img");

        const blurredLayer = document.createElement("div");
        blurredLayer.style.backgroundImage = `url(${user.pic})`;
        blurredLayer.classList.add("blurred-layer");

        const content = document.createElement("div");
        content.classList.add("content");

        const heading = document.createElement("h3");
        heading.textContent = user.name;

        const para = document.createElement("p");
        para.textContent = user.bio;

        content.append(heading, para);
        card.append(img, blurredLayer, content);

        cards.append(card);
    });
}

function searchUsers() {

    const value = inp.value.trim().toLowerCase();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(value)
    );

    showUsers(filteredUsers);
}

inp.addEventListener("input", searchUsers);

showUsers(users);