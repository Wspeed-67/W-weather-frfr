document.getElementById('regform').addEventListener('submit', () => {
   

    event.preventDefault();
    // lay gai tri tu cac truong input
    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;

    // hien thi cac gia tri trong truong
    var resultDiv = document.getElementById('result')
    resultDiv.innerHTML = `<h3> Submittes Infor</h3>`;
    resultDiv.innerHTML += `<p>Name: ${name}</p>`;
    resultDiv.innerHTML += `<p>Email: ${email}</p>`;
    resultDiv.innerHTML += `<p>Password: ${password}</p>`;
})