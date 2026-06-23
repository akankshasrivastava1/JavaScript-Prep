fetch() is a built‑in JavaScript function used to make HTTP requests (GET, POST, PUT, DELETE, etc.) to an API or server.
It returns a Promise.

## syntax
fetch(url, options)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));

 How fetch() works:
1️⃣ Send request
JavaScript sends a request to the given URL.
2️⃣ Get response
fetch() returns a Response object.
3️⃣ Convert response to real data
For JSON data, you must call:

response.json()

This itself returns a Promise, so you need another .then(...).
4️⃣ Handle errors
Use .catch(...) to handle network errors.
