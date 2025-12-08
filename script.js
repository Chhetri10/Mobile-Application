
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { 
  getDatabase, ref, push, set, onValue, update, remove 
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

// ✅ Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyA3cSq9yQiBuz8k_NBNnTctK1FCza084uQ",
  authDomain: "newproject-6e874.firebaseapp.com",
  projectId: "newproject-6e874",
  storageBucket: "newproject-6e874.firebasestorage.app",
  messagingSenderId: "838515327032",
  appId: "1:838515327032:web:124ef80f43c38ebf6d66cd",
  measurementId: "G-4WEZ3LXEQX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ADD USER
document.getElementById("addBtn").addEventListener("click", () => {
  const name = document.getElementById("nameInput").value;
  const email = document.getElementById("emailInput").value;

  if (!name || !email) {
    alert("Please fill all fields");
    return;
  }

  const usersRef = ref(db, "users");
  const newUser = push(usersRef);

  set(newUser, { name, email });

  document.getElementById("nameInput").value = "";
  document.getElementById("emailInput").value = "";
});

// READ USERS
const usersRef = ref(db, "users");

onValue(usersRef, (snapshot) => {
  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  const data = snapshot.val();
  if (!data) return;

  Object.keys(data).forEach((id) => {
    const user = data[id];

    tableBody.innerHTML += `
      <tr>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>
          <button class="action-btn edit-btn" onclick="editUser('${id}', '${user.name}', '${user.email}')">Edit</button>
          <button class="action-btn delete-btn" onclick="deleteUser('${id}')">Delete</button>
        </td>
      </tr>
    `;
  });
});

// EDIT USER
window.editUser = function(id, name, email) {
  const newName = prompt("Edit Name:", name);
  const newEmail = prompt("Edit Email:", email);

  if (newName && newEmail) {
    update(ref(db, "users/" + id), {
      name: newName,
      email: newEmail
    });
  }
};

// DELETE USER
window.deleteUser = function(id) {
  if (confirm("Are you sure you want to delete this user?")) {
    remove(ref(db, "users/" + id));
  }
};
