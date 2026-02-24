const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png",
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png",
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png",
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png",
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png",
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png",
  },
];

const teamContainer = document.querySelector(".team-container");

for (let i = 0; i < teamMembers.length; i++) {
  const { name, role, email, img } = teamMembers[i];
  buildCard(name, role, email, img);
}


let formName = document.getElementById("nome")
let formRole = document.getElementById("role")
let formEmail = document.getElementById("email")
let formImage = document.getElementById("image")

let memberForm = document.getElementById("member-form")

memberForm.addEventListener("submit",
    (e) => {
        e.preventDefault();
        buildCard(formName.value, formRole.value, formEmail.value, formImage.value)
    }
);



function buildCard(name, role, email, img) {
    const cardContainer = document.createElement("div");
    cardContainer.classList.add("team-card")

    const imageContainer = document.createElement("div");
    imageContainer.classList.add("card-image")

    const memberImage = document.createElement("img");
    memberImage.src = img;

    imageContainer.appendChild(memberImage)
    cardContainer.appendChild(imageContainer)

    const textContainer = document.createElement("div");
    textContainer.classList.add("card-text");

    const memberName = document.createElement("h3");
    memberName.innerText = name

    const memberRole = document.createElement("p");
    memberRole.innerText = role

    const memberEmail = document.createElement("a");
    memberEmail.innerText = email

    textContainer.appendChild(memberName);
    textContainer.appendChild(memberRole);
    textContainer.appendChild(memberEmail);
    

    cardContainer.appendChild(textContainer);
    

    teamContainer.appendChild(cardContainer);

}

