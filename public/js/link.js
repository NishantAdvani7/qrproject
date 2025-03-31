// Store the current link data
let currentLink = null;

// Open generate popup function
function openGeneratePopup() {
    if (currentLink) {
        alert("You can only have one active link at a time. Please delete the existing link to create a new one.");
        return;
    }
    document.getElementById('generatePopup').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
}

// Open delete popup function
function openDeletePopup() {
    document.getElementById('deleteHotelName').value = '';
    document.getElementById('deletePassword').value = '';
    document.getElementById('deletePopup').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
}

// Close all popups function
function closeAllPopups() {
    document.getElementById('generatePopup').style.display = 'none';
    document.getElementById('deletePopup').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
}

// Generate link functionality
document.getElementById("send").addEventListener("click", async (e) => {
    let hotelName = document.getElementById("hotel").value;
    let hotelPassword = document.getElementById("password").value;

    if (!hotelName || !hotelPassword) {
        alert("Please fill in all fields");
        return;
    }

    try {
        let response = await fetch("/genratePass", {
            method: "post",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ hotelName, hotelPassword })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        let res = await response.json();
        
        if (res.check) {
            closeAllPopups();
            
            currentLink = {
                hotelName,
                url: `https://kitchen-jno6.onrender.com/?h=${res.store1}&?p=${res.store}`,
                password: hotelPassword
            };

            displayCurrentLink();
        } else {
            alert(res.message || "There was an error generating the link. Please try again.");
        }
    } catch (error) {
        console.error('Error:', error);
        alert("There was an error generating the link. Please try again.");
    }
});

// Delete link functionality
document.getElementById("confirmDelete").addEventListener("click", async (e) => {
    let deleteHotelName = document.getElementById("deleteHotelName").value;
    let deletePassword = document.getElementById("deletePassword").value;

    try {
        let response = await fetch("/deletes", {
            method: "post",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ hotel: deleteHotelName, pass: deletePassword })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        let res = await response.json();
        if (res.check) {
            location.reload();
        } else {
            alert(res.message || "Failed to delete link. Please check your credentials.");
        }
    } catch (error) {
        console.error('Error:', error);
        alert("There was an error deleting the link. Please try again.");
    }
});

// Display the current link in the UI
function displayCurrentLink() {
    document.getElementById('noLinkMessage').style.display = 'none';
    
    // Remove any existing link card
    document.getElementById('linkContainer').querySelector('.link-card')?.remove();
    
    // Create a new link card
    const card = document.createElement('div');
    card.className = 'card link-card';
    card.innerHTML = `
        <h3><i class="fas fa-check-circle" style="color: var(--success-color)"></i> Active Link</h3>
        <p>Hotel: ${currentLink.hotelName}</p>
        <p>Your kitchen dashboard is now ready. Share this link with your staff:</p>
        <div style="background: #333; padding: 10px; border-radius: 5px; margin: 15px 0; word-break: break-all;">
            <a href="${currentLink.url}" style="color: var(--accent-color);" target="_blank">
                ${currentLink.url}
            </a>
        </div>
        <div class="link-actions">
            <button class="btn-primary" onclick="copyToClipboard('${currentLink.url}')">
                <i class="fas fa-copy"></i> Copy Link
            </button>
            <button class="btn-danger" onclick="openDeletePopup()">
                <i class="fas fa-trash"></i> Delete Link
            </button>
        </div>
    `;
    
    document.getElementById('linkContainer').prepend(card);
}

// Copy to clipboard function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert("Link copied to clipboard!");
    }).catch(err => {
        console.error('Could not copy text: ', err);
    });
}

// Check if there's a saved link when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Here you would typically fetch the existing link from your server
    // For this example, we'll just check if we have a currentLink
    if (currentLink) {
        displayCurrentLink();
    }
});
