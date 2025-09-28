 const users = [
      {
        username: "aryan01",
        name: "aryan gupta",
        bio: "just livin.",
        totalRepos: 4200,
        profilePic: "pic1.jpg"
      },
      { 
        username: "smartroxx",
        name: "sumti devi",
        bio: "cake murderer",
        totalRepos: 2,
        profilePic: "pic2.jpg"
      },
      {
        username: "smartyboi",
        name: "anand sharma",
        bio: "looking left cause i am mister right",
        totalRepos: 3,
        profilePic: "pic3.jpg"
      },
      {
        username: "wanderlust",
        name: "prasad kumur",
        bio: "anime lover",
        totalRepos: 29,
        profilePic: "images.jpg"
      }
    ];

    function searchUser() {
      const query = document.getElementById("searchInput").value.trim().toLowerCase();
      const resultDiv = document.getElementById("result");

      const user = users.find(u => u.username.toLowerCase() === query);

      if (user) {
        resultDiv.innerHTML = `
          <div class="profile-card">
            <img src="${user.profilePic}" alt="${user.name}'s profile picture" />
            <h2>${user.name}</h2>
            <p><strong>Bio:</strong> ${user.bio}</p>
            <p><strong>Total Repos:</strong> ${user.totalRepos}</p>
          </div>
        `;
      } else {
        resultDiv.innerHTML = `<p class="not-found">User Not Found</p>`;
      }
    }