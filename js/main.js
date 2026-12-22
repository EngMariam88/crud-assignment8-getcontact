var totalContacts = document.getElementById("totalContacts");
var favoritesCount = document.getElementById("favoritesCount");
var emergencyCount = document.getElementById("emergencyCount");

var contactsCount = document.getElementById("contactsCount");
var searchInput = document.getElementById("searchInput");
var rowData;
var contactsList;

var emergencyList = document.getElementById("emergencyList");
var favoritesList = document.getElementById("favoritesList");
var photoInputBtn = document.getElementById("photoInput");
var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var favoriteInput = document.getElementById("isFavorite");
var emergencyInput = document.getElementById("isEmergency");
var saveContactBtn = document.getElementById("saveContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");
var newIdex = 0;

var allContacts;

if (localStorage.getItem("allContacts") != null) {
  allContacts = JSON.parse(localStorage.getItem("allContacts"));
  displayAllContacts();
} else {
  allContacts = [];
}

function addContact() {
  if (
    validateName() == true &&
    validatePhone() == true &&
    validateEmail() == true &&
    validateAddress() == true
  ) {
    var contact = {
      image: photoInputBtn.files[0] ? photoInputBtn.files[0].name : "",
      name: fullNameInput.value.trim(),
      phoneNumber: phoneNumberInput.value.trim(),
      emailAddress: emailAddressInput.value.trim(),
      address: addressInput.value.trim(),
      group: groupInput.value,
      notes: notesInput.value.trim(),
      favorite: favoriteInput.checked,
      emergency: emergencyInput.checked,
    };

    allContacts.push(contact);
    localStorage.setItem("allContacts", JSON.stringify(allContacts));
    displayAllContacts();
    reset();
    var modalElement = document.getElementById("addContactModal");
    var modal = bootstrap.Modal.getOrCreateInstance(modalElement);
    modal.hide();
    Swal.fire({
      title: "Added",
      text: "Contact has been added successfully",
      icon: "success",
    });
  } else {
    alert("Invalid data");
  }
}

function displayAllContacts() {
  var cartoona = "";
  for (var i = 0; i < allContacts.length; i++) {
    cartoona += `<div class="col-md-6">
                    <div class="contact-card">
                      <div class="contact-header">
                        <div class="contact-avatar bg-danger">${getImageContact(allContacts[i])}</div>

                        <div class="contact-info">
                          <h4>${allContacts[i].name}</h4>
                        </div>
                      </div>
                      <div class="contact-details">
                        <div class="contact-detail phone">
                          <i class="fas fa-phone"></i>
                          <span>${allContacts[i].phoneNumber}</span>
                        </div>
                        <div class="contact-detail email">
                          <i class="fas fa-envelope"></i>
                          <span>${allContacts[i].emailAddress}</span>
                        </div>
                        <div class="contact-detail address">
                          <i class="fas fa-map-marker-alt"></i>
                          <span>${allContacts[i].address}</span>
                        </div>
                      </div>
                      <div class="contact-tags">
                        <span class="tag other">${allContacts[i].group}</span>
                      </div>
                      <div class="contact-actions">
                        <a href="tel:${allContacts[i].phoneNumber}" class="contact-action call" title="Call">
                          <i class="fas fa-phone"></i>
                        </a>
                        <a  href="mailto:${allContacts[i].emailAddress}" class="contact-action email" title="Email">
                          <i class="fas fa-envelope"></i>
                        </a>
                        <button
                          class="contact-action favorite"
                          id ="starBtn-${i}"
                          title="Favorite" 
                          onclick="toggleFavorite(${i})"
                        >
                          <i class="far fa-star" id ="starIcon"></i>
                        </button>
                        <button
                          class="contact-action emergency"
                          title="Emergency" 
                          id="heartBtn-${i}"
                          onclick="toggleEmergency(${i})"
                        >
                          <i class="far fa-heart"></i>
                        </button>
                        <button class="contact-action" title="Edit" onclick="editContact(${i})" >
                          <i class="fas fa-edit"></i>
                        </button>
                        <button class="contact-action delete" title="Delete" onclick="deleteContact(${i})">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                </div>`;
  }
  document.getElementById("rowData").innerHTML = cartoona;
  document.getElementById("totalContacts").innerHTML = allContacts.length;
  document.getElementById("contactsCount").innerHTML = allContacts.length;
  colorStar();
  colorHeart();
  countFav();
  countEmg();
  displayFavorites();
  displayEmergency();
}

//display first letter from contact name
function getFirstLetter(name) {
  var words = name.trim().split(" ");
  var firstWord = words[0].slice(0, 1);
  var final;
  if (words.length > 1) {
    var secondWord = words[1].slice(0, 1);
    var final = firstWord + secondWord;
    // console.log(final);
  } else {
    final = firstWord;
    // console.log(final.toUpperCase());
  }
  return final.toUpperCase();
}

//image contact
function getImageContact(contact) {
  if (contact.image) {
    return `<img src="images/${contact.image.replace("images/", "")}">`;
  } else {
    return getFirstLetter(contact.name);
  }
}

//color star with yellow or no
function colorStar() {
  for (var i = 0; i < allContacts.length; i++) {
    var starBtn = document.getElementById("starBtn-" + i);
    if (allContacts[i].favorite == true) {
      starBtn.innerHTML = `<i class="fas fa-star text-warning" id ="starIcon"></i>`;
      // console.log("colored");
    } else {
      starBtn.innerHTML = `<i class="far fa-star" id ="starIcon"></i>`;
      // console.log("uncolored");
    }
  }
}
//(add star or remove it from card)
function toggleFavorite(index) {
  console.log("star");
  if (allContacts[index].favorite == false) {
    allContacts[index].favorite = true;
  } else {
    allContacts[index].favorite = false;
  }
  localStorage.setItem("allContacts", JSON.stringify(allContacts));
  displayAllContacts();
}
//color heart with red or no
function colorHeart() {
  for (var i = 0; i < allContacts.length; i++) {
    var heartBtn = document.getElementById("heartBtn-" + i);
    if (allContacts[i].emergency == true) {
      heartBtn.innerHTML = `<i class="fas fa-heart text-danger"></i>`;
      // console.log("colored");
    } else {
      heartBtn.innerHTML = `<i class="far fa-heart" ></i>`;
      // console.log("uncolored");
    }
  }
}
//(add heart or remove it from card)
function toggleEmergency(index) {
  console.log("Emg");
  if (allContacts[index].emergency == false) {
    allContacts[index].emergency = true;
  } else {
    allContacts[index].emergency = false;
  }
  localStorage.setItem("allContacts", JSON.stringify(allContacts));
  displayAllContacts();
}
//count favorites cards
function countFav() {
  var count = 0;
  for (var i = 0; i < allContacts.length; i++) {
    if (allContacts[i].favorite == true) {
      count++;
    }
  }
  // console.log(count);
  favoritesCount.innerHTML = count;
}
//count emergencys cards
function countEmg() {
  var count = 0;
  for (var i = 0; i < allContacts.length; i++) {
    if (allContacts[i].emergency == true) {
      count++;
    }
  }
  // console.log(count);
  emergencyCount.innerHTML = count;
}
//reset or clear form
function reset() {
  fullNameInput.value = null;
  phoneNumberInput.value = null;
  emailAddressInput.value = null;
  addressInput.value = null;
  groupInput.value = null;
  notesInput.value = null;
  favoriteInput.checked = null;
  emergencyInput.checked = null;
  photoInputBtn.value = null;
  phoneNumberInput.classList.remove("is-valid", "is-invalid");
  emailAddressInput.classList.remove("is-valid", "is-invalid");
  addressInput.classList.remove("is-valid", "is-invalid");
  fullNameInput.classList.remove("is-valid", "is-invalid");
}
var index;
function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      allContacts.splice(index, 1);
      localStorage.setItem("allContacts", JSON.stringify(allContacts));
      displayAllContacts();
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}
//edit function
var idex;
function editContact(idex) {
  console.log("edited", idex);
  var modalElement = document.getElementById("addContactModal");
  var modal = bootstrap.Modal.getOrCreateInstance(modalElement);
  modal.show();

  fullNameInput.value = allContacts[idex].name;
  phoneNumberInput.value = allContacts[idex].phoneNumber;
  emailAddressInput.value = allContacts[idex].emailAddress;
  addressInput.value = allContacts[idex].address;
  groupInput.value = allContacts[idex].group;
  notesInput.value = allContacts[idex].notes;
  favoriteInput.checked = allContacts[idex].favorite;
  emergencyInput.checked = allContacts[idex].emergency;
  newIdex = idex;

  document.getElementById("saveContactBtn").classList.add("d-none");
  document.getElementById("updateContactBtn").classList.remove("d-none");
}
//update function
function updateContact() {
  var imageName = allContacts[newIdex].image;
  if (
    !(validateName() && validatePhone() && validateEmail() && validateAddress())
  )
    return;
  if (photoInputBtn.files[0]) {
    imageName = photoInputBtn.files[0].name;
  }
  var updateContact = {
    image: imageName,
    name: fullNameInput.value.trim(),
    phoneNumber: phoneNumberInput.value.trim(),
    emailAddress: emailAddressInput.value.trim(),
    address: addressInput.value.trim(),
    group: groupInput.value,
    notes: notesInput.value.trim(),
    favorite: favoriteInput.checked,
    emergency: emergencyInput.checked,
  };
  allContacts.splice(newIdex, 1, updateContact);
  localStorage.setItem("allContacts", JSON.stringify(allContacts));
  displayAllContacts();
  reset();
  Swal.fire({
    title: "Updated",
    text: "Contact has been updated successfully.",
    icon: "success",
  });
  document.getElementById("saveContactBtn").classList.remove("d-none");
  document.getElementById("updateContactBtn").classList.add("d-none");
  var modalElement = document.getElementById("addContactModal");
  var modal = bootstrap.Modal.getOrCreateInstance(modalElement);
  modal.hide();
}
//search function
function searchContact() {
  var term = searchInput.value.trim();
  var cartoona = "";
  for (var i = 0; i < allContacts.length; i++) {
    console.log(i, allContacts[i]);

    if (
      allContacts[i].name.toLowerCase().includes(term.toLowerCase()) ||
      allContacts[i].phoneNumber.includes(term) ||
      allContacts[i].emailAddress.toLowerCase().includes(term.toLowerCase())
    ) {
      cartoona += `<div class="col-md-6">
                    <div class="contact-card">
                      <div class="contact-header">
                        <div class="contact-avatar bg-danger">${getFirstLetter(allContacts[i].name)}</div>
                        <div class="contact-info">
                          <h4>${allContacts[i].name}</h4>
                        </div>
                      </div>
                      <div class="contact-details">
                        <div class="contact-detail phone">
                          <i class="fas fa-phone"></i>
                          <span>${allContacts[i].phoneNumber}</span>
                        </div>
                        <div class="contact-detail email">
                          <i class="fas fa-envelope"></i>
                          <span>${allContacts[i].emailAddress}</span>
                        </div>
                        <div class="contact-detail address">
                          <i class="fas fa-map-marker-alt"></i>
                          <span>${allContacts[i].address}</span>
                        </div>
                      </div>
                      <div class="contact-tags">
                        <span class="tag other">Other</span>
                      </div>
                      <div class="contact-actions">
                        <a href="tel:${allContacts[i].phoneNumber}"     class="contact-action call" title="Call">
                          <i class="fas fa-phone"></i>
                        </a>
                        <a href="mailto:${allContacts[i].emailAddress}" class="contact-action email" title="Email">
                          <i class="fas fa-envelope"></i>
                        </a>
                        <button
                          class="contact-action favorite"
                          title="Favorite"
                        >
                          <i class="far fa-star"></i>
                        </button>
                        <button
                          class="contact-action emergency"
                          title="Emergency"
                        >
                          <i class="far fa-heart"></i>
                        </button>
                        <button class="contact-action" title="Edit" onclick="editContact(${i})" >
                          <i class="fas fa-edit"></i>
                        </button>
                        <button class="contact-action delete" title="Delete" onclick="deleteContact(${i})">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                </div>`;
    }
  }
  document
    .getElementById("notFound")
    .classList.toggle("d-none", cartoona != "");
  document.getElementById("rowData").innerHTML = cartoona;
}
//display favorite cards sidebar
function displayFavorites() {
  var cartona = "";
  for (var i = 0; i < allContacts.length; i++) {
    if (allContacts[i].favorite == true) {
      cartona += `<div class="sidebar-contact-card">
                  <div
                    class="sidebar-contact-avatar"
                    style="background: #3b82f6"
                  >
                    ${getImageContact(allContacts[i])}
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${allContacts[i].name}</h5>
                    <p>${allContacts[i].phoneNumber}</p>
                  </div>
                  <a  href="tel:${allContacts[i].phoneNumber}"  class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </a>
                </div>`;
    }
  }
  // console.log("display");
  favoritesList.innerHTML = cartona;
}
//display emergency cards sidebar
function displayEmergency() {
  var cartona = "";
  for (var i = 0; i < allContacts.length; i++) {
    if (allContacts[i].emergency == true) {
      cartona += `<div class="sidebar-contact-card">
                  <div
                    class="sidebar-contact-avatar"
                    style="background: #3b82f6"
                  >
                    ${getImageContact(allContacts[i])}
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${allContacts[i].name}</h5>
                    <p>${allContacts[i].phoneNumber}</p>
                  </div>
                  <a  href="tel:${allContacts[i].phoneNumber}"  class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </a>
                </div>`;
    }
  }
  console.log("display");
  emergencyList.innerHTML = cartona;
}

function validateName() {
  console.log("work");
  var alertName = document.getElementById("alertName");
  var regexName = /^[A-Z][a-z]{2,14}( [A-Z][a-z]{2,14})*$/;
  var fullNameValue = fullNameInput.value;
  if (regexName.test(fullNameValue) == true) {
    fullNameInput.classList.add("is-valid");
    fullNameInput.classList.remove("is-invalid");
    alertName.classList.add("d-none");
    return true;
  } else {
    fullNameInput.classList.remove("is-valid");
    fullNameInput.classList.add("is-invalid");
    alertName.classList.remove("d-none");
    return false;
  }
}

function validatePhone() {
  // console.log("work");
  var alertPhone = document.getElementById("alertPhone");
  var regexPhone = /^01[0125][0-9]{8}$/;
  var phoneValue = phoneNumberInput.value;
  if (regexPhone.test(phoneValue) == true) {
    phoneNumberInput.classList.add("is-valid");
    phoneNumberInput.classList.remove("is-invalid");
    alertPhone.classList.add("d-none");
    return true;
  } else {
    phoneNumberInput.classList.remove("is-valid");
    phoneNumberInput.classList.add("is-invalid");
    alertPhone.classList.remove("d-none");
    return false;
  }
}

function validateEmail() {
  // console.log("work");
  var alertEmail = document.getElementById("alertEmail");
  var regexEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/;
  var emailValue = emailAddressInput.value;
  if (regexEmail.test(emailValue) == true) {
    emailAddressInput.classList.add("is-valid");
    emailAddressInput.classList.remove("is-invalid");
    alertEmail.classList.add("d-none");
    return true;
  } else {
    emailAddressInput.classList.remove("is-valid");
    emailAddressInput.classList.add("is-invalid");
    alertEmail.classList.remove("d-none");
    return false;
  }
}

function validateAddress() {
  // console.log("work");
  var alertAddress = document.getElementById("alertAddress");
  var regexAddress = /^[A-Za-z0-9\u0600-\u06FF ,.\-\/]{3,50}$/;
  var addressValue = addressInput.value;
  if (regexAddress.test(addressValue) == true) {
    addressInput.classList.add("is-valid");
    addressInput.classList.remove("is-invalid");
    alertAddress.classList.add("d-none");
    return true;
  } else {
    addressInput.classList.remove("is-valid");
    addressInput.classList.add("is-invalid");
    alertAddress.classList.remove("d-none");
    return false;
  }
}
