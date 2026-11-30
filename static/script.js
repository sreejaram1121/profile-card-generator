const form = document.getElementById("profileForm");
const message = document.getElementById("message");
const button = document.getElementById("submitButton");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const profileData = {
        name: document.getElementById("name").value.trim(),
        bio: document.getElementById("bio").value.trim(),
        image_url: document.getElementById("image_url").value.trim()
    };

    message.textContent = "";
    message.className = "";

    button.disabled = true;
    button.textContent = "Generating...";

    try {
        // Send the form data to the Python Flask backend using POST.
        const response = await fetch("/generate-profile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(profileData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Something went wrong.");
        }

        // Display the data returned by the backend.
        document.getElementById("profileName").textContent = result.profile.name;
        document.getElementById("profileBio").textContent = result.profile.bio;

        const profileImage = document.getElementById("profileImage");
        profileImage.src = result.profile.image_url;
        profileImage.onerror = function() {
            this.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400";
        };

        message.textContent = result.message;
        message.className = "success";
    } catch (error) {
        message.textContent = error.message;
        message.className = "error";
    } finally {
        button.disabled = false;
        button.innerHTML = 'Generate Profile <span>→</span>';
    }
});
