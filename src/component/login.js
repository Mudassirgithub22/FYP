

loginUser = (e) => {
    e.preventDefault();
    const { email, password } = this.state;
  
    // POST request using fetch()
    fetch("http://localhost:5000/api/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      headers: {
        "Content-type": "application/json; charset=UTF-8"
      }
    })
      .then(async (res) => {
        const data = await res.json();
        console.log(data);
        if (data.status) {
          localStorage.setItem("data", JSON.stringify(data.user));
          window.location.replace('./index.html');
        } else {
          alert('Invalid user');
        }
      })
      .catch((error) => {
        console.log(error);
      });
    }
    
  

