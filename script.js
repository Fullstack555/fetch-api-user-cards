function getusers() {
    fetch("https://randomuser.me/api/?results=3")

.then((rawdata) => rawdata.json())
.then((data) => {
    document.querySelector(".users").innerHTML = "";
    data.results.forEach(function (user) {

      const card = document.createElement("div");
      card.className =
        "bg-[#1E293B] w-[500px] p-6 rounded-xl shadow-lg flex items-center gap-6 mb-4";

      
      const avatar = document.createElement("img");
      avatar.src = user.picture.large;
      avatar.alt = "User Avatar";
      avatar.className =
        "w-20 h-20 rounded-full object-cover border-2 border-gray-500";
  
      const textContainer = document.createElement("div");

      const name = document.createElement("h1");
      name.textContent = user.name.first + " " + user.name.last;
      name.className = "text-white text-3xl font-bold";

      const email = document.createElement("p");
      email.textContent = user.email;
      email.className = "text-gray-400 text-lg";

      const button = document.createElement("button");
      button.textContent = "Active";
      button.className =
        "mt-3 px-4 py-2 bg-blue-700 text-white rounded-full";
 
      textContainer.appendChild(name);
      textContainer.appendChild(email);
      textContainer.appendChild(button);

      card.appendChild(avatar);
      card.appendChild(textContainer);

      document.querySelector(".users").appendChild(card);
    });

  })
  .catch((err) => console.log(err));
}
getusers();

document.querySelector("#refreshBtn")
.addEventListener("click", function () {
    getusers();
});