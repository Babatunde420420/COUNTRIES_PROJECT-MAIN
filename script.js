const wrapper = document.querySelector("#usersWrapper");
const loader = document.querySelector("#loader");

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
   
    return response.json();
  })
  .then((users) => {
    
    users.forEach((user) => {
      const card = `
        <div class="col-sm-6 col-lg-4">
          <div class="card shadow-sm border-0">
            <img src="https://i.pravatar.cc/150?img=${user.id}" 
                 class="card-img-top" 
                 alt="${user.name}" 
                 style="height:200px; object-fit:cover;">
            <div class="card-body">
              <h5 class="card-title">${user.name}</h5>
              <p class="card-text">
                <strong>Username:</strong> ${user.username}<br>
                <strong>Email:</strong> ${user.email}<br>
                <strong>City:</strong> ${user.address.city}
              </p>
              <a href="mailto:${user.email}" class="btn btn-primary">Contact</a>
            </div>
          </div>
        </div>`;

      wrapper.innerHTML += card;
    });
  })
  .catch((error) => {
    wrapper.innerHTML = `
      <div class="alert alert-danger text-center" role="alert">
        ${error.message}
      </div>`;
  })
  .finally(() => {
    
    loader.remove();
  });
