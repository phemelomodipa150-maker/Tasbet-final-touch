
document.addEventListener("DOMContentLoaded", function () {

    const aiButton = document.querySelector(".ai-assistant-button");
    const pageAiButtons = document.querySelectorAll(".ai-button");
    const aiChatWindow = document.querySelector(".ai-chat-window");
    const aiCloseButton = document.querySelector(".ai-close-button");
    const aiSuggestions = document.querySelectorAll(".ai-suggestions button");
    const aiResponse = document.querySelector(".ai-response");

    // Open the assistant on the homepage
    function openAssistant() {
        if (aiChatWindow) {
            aiChatWindow.style.display = "flex";
        }
    }

    // Homepage assistant button
    if (aiButton) {
        aiButton.addEventListener("click", openAssistant);
    }

    // Buttons on other pages
    pageAiButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            if (aiChatWindow) {
                openAssistant();
            } else {
                window.location.href = "index.html#ask-tasbetpark";
            }
        });
    });

    // Automatically open assistant when arriving from another page
    if (window.location.hash === "#ask-tasbetpark") {
        openAssistant();
    }

    // Close assistant
    if (aiCloseButton && aiChatWindow) {
        aiCloseButton.addEventListener("click", function () {
            aiChatWindow.style.display = "none";
        });
    }

    // Assistant suggestions
    aiSuggestions.forEach(function (button) {

        button.addEventListener("click", function () {

            const question = button.textContent.trim();
            let answer = "";

            if (question.includes("Admissions")) {
                answer = "For current admission information, please contact Tasbetpark Primary School on 013 697 0118.";
            } else if (question.includes("Academics")) {
                answer = "Tasbetpark Primary School supports learners from Grade R to Grade 7. The school offers English and Afrikaans.";
            } else if (question.includes("Sport")) {
                answer = "Tasbetpark learners participate in school sport, including soccer, athletics and cross-country.";
            } else if (question.includes("Arts & Culture")) {
                answer = "Tasbetpark encourages poetry, public speaking, debate, literacy and creative expression.";
            } else if (question.includes("Parents")) {
                answer = "Parents can find information about academics, school life, sport, arts and culture on the Tasbetpark website.";
            } else if (question.includes("Contact")) {
                answer = "You can contact Tasbetpark Primary School on 013 697 0118 or email admin@tassies.co.za. The school is located at 2 Simfonie Street, Tasbet Park, eMalahleni, Mpumalanga.";
            }

            if (aiResponse) {
                const questionHeading = document.createElement("strong");
                questionHeading.textContent = question;

                const answerParagraph = document.createElement("p");
                answerParagraph.textContent = answer;

                aiResponse.replaceChildren(questionHeading, answerParagraph);
                aiResponse.style.display = "block";
            }

        });

    });

});


 // MOBILE NAVIGATION MENU

document.querySelectorAll(".menu-toggle").forEach(button => {

    button.addEventListener("click", () => {

        const navigation = document.getElementById(
            button.getAttribute("aria-controls")
        );

        if (!navigation) return;

        const isOpen = navigation.classList.toggle("active");

        button.setAttribute("aria-expanded", isOpen);

        button.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

});


// MOBILE NEWS DROPDOWN

document.querySelectorAll(".dropdown-toggle").forEach(link => {

    link.addEventListener("click", event => {

        if (window.matchMedia("(max-width: 900px)").matches) {

            event.preventDefault();

            const dropdown = link.closest(".nav-dropdown");

            if (dropdown) {
                dropdown.classList.toggle("active");
            }

        }

    });

});
