
// Get HTML Elements

var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");

var isFavoriteInput = document.getElementById("isFavorite");
var isEmergencyInput = document.getElementById("isEmergency");

var photoInput = document.getElementById("photoInput");
var photoPreview = document.getElementById("photoPreview");
var searchInput = document.getElementById("searchInput");

var contactList = [];
var updatedIndex = 0;
var selectedImage = "";

var avatarColors = [
    "#ef4444",
    "#3b82f6",
    "#6366f1",
    "#10b981",
    "#f97316",
    "#8b5cf6"
];


// Load Data From LocalStorage

var dataFromLocalStorage = localStorage.getItem("contactData");

if (dataFromLocalStorage != null) {
    contactList = JSON.parse(dataFromLocalStorage);
}

displayContacts();


// Save Data In LocalStorage

function saveToLocalStorage() {
    localStorage.setItem("contactData", JSON.stringify(contactList));
}


// Clear Form

function clearForm() {

    fullNameInput.value = "";
    phoneNumberInput.value = "";
    emailAddressInput.value = "";
    addressInput.value = "";
    groupInput.value = "";
    notesInput.value = "";

    isFavoriteInput.checked = false;
    isEmergencyInput.checked = false;

    photoInput.value = "";
    selectedImage = "";

    photoPreview.innerHTML = '<i class="fas fa-user"></i>';
}


// Prepare Add Contact

function prepareAdd() {

    clearForm();

    document.getElementById("addContactModalLabel").innerHTML = "Add New Contact";

    document.getElementById("saveContactBtn").classList.remove("d-none");

    document.getElementById("updateContactBtn").classList.add("d-none");
}


// Get Contact Data

function getContactData(indexForColor) {

    var contactColor = avatarColors[contactList.length % avatarColors.length];

    if (indexForColor != undefined) {
        contactColor = contactList[indexForColor].color;
    }

    var contactObject = {

        name: fullNameInput.value.trim(),
        phone: phoneNumberInput.value.trim(),
        email: emailAddressInput.value.trim(),
        address: addressInput.value.trim(),
        group: groupInput.value,
        notes: notesInput.value.trim(),

        favorite: isFavoriteInput.checked,
        emergency: isEmergencyInput.checked,

        image: selectedImage,
        color: contactColor
    };

    return contactObject;
}


// Validation

function validation() {

    var name = fullNameInput.value.trim();
    var phone = phoneNumberInput.value.trim();
    var email = emailAddressInput.value.trim();

    var nameRegex = /^[a-zA-Z\u0600-\u06FF\s]{2,50}$/;
    var phoneRegex = /^\+?[0-9\s()-]{7,20}$/;
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (name == "") {

        Swal.fire({
            icon: "error",
            title: "Name Required",
            text: "Please enter contact name."
        });

        return false;
    }


    if (!nameRegex.test(name)) {

        Swal.fire({
            icon: "error",
            title: "Invalid Name",
            text: "Please enter a valid name."
        });

        return false;
    }


    if (phone == "") {

        Swal.fire({
            icon: "error",
            title: "Phone Required",
            text: "Please enter phone number."
        });

        return false;
    }


    if (!phoneRegex.test(phone)) {

        Swal.fire({
            icon: "error",
            title: "Invalid Phone",
            text: "Please enter a valid phone number."
        });

        return false;
    }


    if (email != "" && !emailRegex.test(email)) {

        Swal.fire({
            icon: "error",
            title: "Invalid Email",
            text: "Please enter a valid email address."
        });

        return false;
    }


    return true;
}


// Get Initials

function getInitials(name) {

    var words = name.trim().split(" ");

    var firstLetter = "";

    for (var i = 0; i < words.length; i++) {

        if (words[i] != "") {

            firstLetter += words[i].charAt(0);

        }

        if (firstLetter.length == 2) {
            break;
        }
    }

    return firstLetter.toUpperCase();
}


// Format Group Name

function formatGroupLabel(group) {

    if (group == "") {
        return "Other";
    }

    return group.charAt(0).toUpperCase() + group.slice(1);
}


// Escape HTML

function escapeHTML(value) {

    var text = String(value);

    text = text.replace(/&/g, "&amp;");
    text = text.replace(/</g, "&lt;");
    text = text.replace(/>/g, "&gt;");
    text = text.replace(/"/g, "&quot;");
    text = text.replace(/'/g, "&#39;");

    return text;
}


// Add Contact

function addContact() {

    if (validation() == false) {
        return;
    }

    var contactObject = getContactData();

    contactList.push(contactObject);

    saveToLocalStorage();

    displayContacts();

    clearForm();

    var modalEl = document.getElementById("addContactModal");

    bootstrap.Modal.getOrCreateInstance(modalEl).hide();

    Swal.fire({
        icon: "success",
        title: "Contact Added!",
        text: "Contact has been added successfully.",
        timer: 1500,
        showConfirmButton: false
    });
}


// Display Contacts

function displayContacts() {

    var box = "";

    var searchValue = searchInput.value.trim().toLowerCase();


    for (var i = 0; i < contactList.length; i++) {

        var contact = contactList[i];

        var name = contact.name.toLowerCase();
        var phone = contact.phone.toLowerCase();
        var email = contact.email.toLowerCase();


        // Search

        if (
            name.indexOf(searchValue) != -1 ||
            phone.indexOf(searchValue) != -1 ||
            email.indexOf(searchValue) != -1
        ) {

            var initials = getInitials(contact.name);

            var bgColor = contact.color;

            if (bgColor == "") {
                bgColor = avatarColors[i % avatarColors.length];
            }


            // Contact Image

            var imageHTML = "";

            if (contact.image != "") {

                imageHTML = '<img src="' + escapeHTML(contact.image) + '" alt="Contact">';

            } else {

                imageHTML = escapeHTML(initials);

            }


            // Favorite And Emergency Classes

            var favBadgeClass = "";
            var emergBadgeClass = "";

            var favBtnActive = "";
            var emergBtnActive = "";

            var favoriteIcon = "far";
            var emergencyIcon = "far";


            if (contact.favorite == true) {

                favBadgeClass = "is-fav";
                favBtnActive = "active";
                favoriteIcon = "fas";

            }


            if (contact.emergency == true) {

                emergBadgeClass = "is-emerg";
                emergBtnActive = "active";
                emergencyIcon = "fas";

            }


            // Group

            var groupKey = contact.group;

            if (groupKey == "") {
                groupKey = "other";
            }

            var groupText = formatGroupLabel(contact.group);


            // Contact Card

            box += `
                <div class="col-md-6">
                    <div class="contact-card">

                        <div class="contact-header">

                            <div class="contact-avatar ${favBadgeClass} ${emergBadgeClass}" style="background: ${escapeHTML(bgColor)}">
                                ${imageHTML}
                            </div>

                            <div class="contact-info">
                                <h4>${escapeHTML(contact.name)}</h4>
                            </div>

                        </div>


                        <div class="contact-details">

                            <div class="contact-detail phone">
                                <i class="fas fa-phone"></i>
                                <span>${escapeHTML(contact.phone)}</span>
                            </div>

                            <div class="contact-detail email">
                                <i class="fas fa-envelope"></i>
                                <span>${escapeHTML(contact.email || "No email")}</span>
                            </div>

                            <div class="contact-detail address">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${escapeHTML(contact.address || "No address")}</span>
                            </div>

                        </div>


                        <div class="contact-tags">

                            <span class="tag ${escapeHTML(groupKey)}">
                                ${escapeHTML(groupText)}
                            </span>

                            ${contact.emergency ? `
                                <span class="tag emergency">
                                    <i class="fas fa-heartbeat"></i>
                                    Emergency
                                </span>
                            ` : ""}

                        </div>


                        <div class="contact-actions">

                            <a href="tel:${escapeHTML(contact.phone)}"
                                class="contact-action call"
                                title="Call">

                                <i class="fas fa-phone"></i>

                            </a>


                            ${contact.email ? `
                                <a href="mailto:${escapeHTML(contact.email)}"
                                    class="contact-action email"
                                    title="Email">

                                    <i class="fas fa-envelope"></i>

                                </a>
                            ` : ""}


                            <button type="button"
                                class="contact-action favorite ${favBtnActive}"
                                onclick="toggleFavorite(${i})"
                                title="Favorite">

                                <i class="${favoriteIcon} fa-star"></i>

                            </button>


                            <button type="button"
                                class="contact-action emergency ${emergBtnActive}"
                                onclick="toggleEmergency(${i})"
                                title="Emergency">

                                <i class="${emergencyIcon} fa-heart"></i>

                            </button>


                            <button type="button"
                                class="contact-action"
                                onclick="readyToUpdate(${i})"
                                title="Edit">

                                <i class="fas fa-edit"></i>

                            </button>


                            <button type="button"
                                class="contact-action delete"
                                onclick="deleteContact(${i})"
                                title="Delete">

                                <i class="fas fa-trash"></i>

                            </button>

                        </div>

                    </div>
                </div>
            `;
        }
    }


    if (box == "") {

        box = `
            <div class="col-12">
                <p class="alert alert-light text-center border">
                    No contacts found.
                </p>
            </div>
        `;

    }


    document.getElementById("rowData").innerHTML = box;

    updateDashboard();

    displayFavorites();

    displayEmergency();
}


// Update Dashboard

function updateDashboard() {

    var favorites = 0;
    var emergency = 0;


    for (var i = 0; i < contactList.length; i++) {

        if (contactList[i].favorite == true) {
            favorites++;
        }

        if (contactList[i].emergency == true) {
            emergency++;
        }

    }


    document.getElementById("totalContacts").innerHTML = contactList.length;

    document.getElementById("favoritesCount").innerHTML = favorites;

    document.getElementById("emergencyCount").innerHTML = emergency;

    document.getElementById("contactsCount").innerHTML = contactList.length;
}


// Display Favorites

function displayFavorites() {

    var box = "";


    for (var i = 0; i < contactList.length; i++) {

        var contact = contactList[i];


        if (contact.favorite == true) {

            var avatarContent = "";

            if (contact.image != "") {

                avatarContent = '<img src="' + escapeHTML(contact.image) + '" alt="Contact">';

            } else {

                avatarContent = escapeHTML(getInitials(contact.name));

            }


            box += `
                <div class="sidebar-contact-card">

                    <div class="sidebar-contact-avatar" style="background: #3b82f6">
                        ${avatarContent}
                    </div>

                    <div class="sidebar-contact-info">
                        <h5>${escapeHTML(contact.name)}</h5>
                        <p>${escapeHTML(contact.phone)}</p>
                    </div>

                    <a href="tel:${escapeHTML(contact.phone)}"
                        class="sidebar-call-btn favorites-call"
                        title="Call">

                        <i class="fas fa-phone"></i>

                    </a>

                </div>
            `;

        }

    }


    if (box == "") {
        box = '<p class="empty-state">No favorite contacts yet.</p>';
    }


    document.getElementById("favoritesList").innerHTML = box;
}


// Display Emergency

function displayEmergency() {

    var box = "";


    for (var i = 0; i < contactList.length; i++) {

        var contact = contactList[i];


        if (contact.emergency == true) {

            var avatarContent = "";

            if (contact.image != "") {

                avatarContent = '<img src="' + escapeHTML(contact.image) + '" alt="Contact">';

            } else {

                avatarContent = escapeHTML(getInitials(contact.name));

            }


            box += `
                <div class="sidebar-contact-card">

                    <div class="sidebar-contact-avatar" style="background: #ef4444">
                        ${avatarContent}
                    </div>

                    <div class="sidebar-contact-info">
                        <h5>${escapeHTML(contact.name)}</h5>
                        <p>${escapeHTML(contact.phone)}</p>
                    </div>

                    <a href="tel:${escapeHTML(contact.phone)}"
                        class="sidebar-call-btn emergency-call"
                        title="Call">

                        <i class="fas fa-phone"></i>

                    </a>

                </div>
            `;

        }

    }


    if (box == "") {
        box = '<p class="empty-state">No emergency contacts yet.</p>';
    }


    document.getElementById("emergencyList").innerHTML = box;
}


// Live Search

searchInput.addEventListener("input", function () {

    displayContacts();

});


// Delete Contact

function deleteContact(index) {

    Swal.fire({

        title: "Are you sure?",

        text: "Do you really want to delete this contact?",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#ef4444",

        cancelButtonColor: "#718096",

        confirmButtonText: "Delete",

        cancelButtonText: "Cancel"

    }).then(function (result) {

        if (result.isConfirmed == true) {

            contactList.splice(index, 1);

            saveToLocalStorage();

            displayContacts();


            Swal.fire({

                icon: "success",

                title: "Deleted!",

                text: "Contact has been deleted.",

                timer: 1500,

                showConfirmButton: false

            });

        }

    });
}


// Ready To Update

function readyToUpdate(index) {

    updatedIndex = index;

    var contact = contactList[index];


    fullNameInput.value = contact.name;
    phoneNumberInput.value = contact.phone;
    emailAddressInput.value = contact.email;
    addressInput.value = contact.address;
    groupInput.value = contact.group;
    notesInput.value = contact.notes;


    isFavoriteInput.checked = contact.favorite;

    isEmergencyInput.checked = contact.emergency;


    selectedImage = contact.image;


    if (selectedImage != "") {

        photoPreview.innerHTML = `
            <img src="${escapeHTML(selectedImage)}" alt="Contact">
        `;

    } else {

        photoPreview.innerHTML = '<i class="fas fa-user"></i>';

    }


    document.getElementById("addContactModalLabel").innerHTML = "Update Contact";

    document.getElementById("saveContactBtn").classList.add("d-none");

    document.getElementById("updateContactBtn").classList.remove("d-none");


    var modalEl = document.getElementById("addContactModal");

    bootstrap.Modal.getOrCreateInstance(modalEl).show();
}


// Update Contact

function updateContact() {

    if (validation() == false) {
        return;
    }


    var contactObject = getContactData(updatedIndex);

    contactList.splice(updatedIndex, 1, contactObject);


    saveToLocalStorage();

    displayContacts();

    clearForm();


    var modalEl = document.getElementById("addContactModal");

    bootstrap.Modal.getOrCreateInstance(modalEl).hide();


    Swal.fire({

        icon: "success",

        title: "Updated!",

        text: "Contact updated successfully.",

        timer: 1500,

        showConfirmButton: false

    });

}


// Toggle Favorite

function toggleFavorite(index) {

    if (contactList[index].favorite == true) {

        contactList[index].favorite = false;

    } else {

        contactList[index].favorite = true;

    }


    saveToLocalStorage();

    displayContacts();
}


// Toggle Emergency

function toggleEmergency(index) {

    if (contactList[index].emergency == true) {

        contactList[index].emergency = false;

    } else {

        contactList[index].emergency = true;

    }


    saveToLocalStorage();

    displayContacts();
}


// Upload Contact Photo

photoInput.addEventListener("change", function () {

    var file = photoInput.files[0];

    if (file == undefined) {
        return;
    }


    if (file.type.indexOf("image/") != 0) {

        Swal.fire({

            icon: "error",

            title: "Invalid File",

            text: "Please select a valid image file."

        });

        photoInput.value = "";

        return;
    }


    if (file.size > 1024 * 1024) {

        Swal.fire({

            icon: "error",

            title: "Image Too Large",

            text: "Please select an image smaller than 1 MB."

        });

        photoInput.value = "";

        return;
    }


    var reader = new FileReader();


    reader.onload = function (event) {

        selectedImage = event.target.result;

        photoPreview.innerHTML = `
            <img src="${escapeHTML(selectedImage)}" alt="Contact">
        `;

    };


    reader.readAsDataURL(file);

});
