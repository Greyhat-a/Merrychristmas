/* =========================================
   CHRISTMAS — A JOURNEY HOME
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. READ PERSONALISATION FROM URL
    // =====================================

    const params = new URLSearchParams(window.location.search);

    const sender = params.get("from") || "Someone special";
    const recipient = params.get("to") || "";
    const phone = params.get("phone") || "";
    const customMessage = params.get("message") || "";

    // Prevent unsafe or excessively long input.
    const safeName = (value, fallback) => {
        const cleaned = String(value)
            .replace(/[<>]/g, "")
            .trim()
            .slice(0, 60);

        return cleaned || fallback;
    };

    const senderName = safeName(sender, "Someone special");
    const recipientName = safeName(recipient, "");

    const message = safeName(
        customMessage,
        "May your Christmas be filled with happiness, peace and beautiful memories. Wishing you a wonderful Christmas and a beautiful year ahead."
    );

    // =====================================
    // 2. SELECT PAGE ELEMENTS
    // =====================================

    const openGiftButton = document.getElementById("openGift");

    const greeting = document.getElementById("greeting");

    const greetingTitle = document.getElementById("greetingTitle");

    const greetingMessage = document.getElementById("greetingMessage");

    const senderElement = document.getElementById("senderName");

    const replyMessage = document.getElementById("replyMessage");

    const replyButton = document.getElementById("replyButton");

    const copyReplyButton = document.getElementById("copyReply");

    const replayButton = document.getElementById("replayJourney");


    // =====================================
    // 3. PERSONALISE THE GREETING
    // =====================================

    greetingTitle.textContent = recipientName
        ? `Merry Christmas, ${recipientName}!`
        : "Merry Christmas!";

    greetingMessage.textContent = message;

    senderElement.textContent = `With love, ${senderName} ❤️`;


    // =====================================
    // 4. OPEN THE CHRISTMAS PRESENT
    // =====================================

    openGiftButton.addEventListener("click", () => {

        openGiftButton.classList.add("hidden");

        greeting.classList.remove("hidden");

        greeting.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    // =====================================
    // 5. REPLY THROUGH WHATSAPP
    // =====================================

    replyButton.addEventListener("click", () => {

        const text = replyMessage.value.trim();

        if (!text) {
            alert("Please write your Christmas wishes first.");
            replyMessage.focus();
            return;
        }

        const encodedMessage = encodeURIComponent(text);

        let whatsappURL;

        if (phone) {

            // Keep only digits in the international number.
            const cleanPhone = phone.replace(/\D/g, "");

            if (!cleanPhone) {
                alert("The sender's phone number is invalid.");
                return;
            }

            whatsappURL = `https://wa.me/${cleanPhone}?text=${encodedMessage}`;

        } else {

            whatsappURL = `https://wa.me/?text=${encodedMessage}`;

        }

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });


    // =====================================
    // 6. COPY THE REPLY
    // =====================================

    copyReplyButton.addEventListener("click", async () => {

        const text = replyMessage.value.trim();

        if (!text) {
            alert("Write a message before copying.");
            return;
        }

        try {

            await navigator.clipboard.writeText(text);

            copyReplyButton.textContent = "Copied successfully!";

            setTimeout(() => {
                copyReplyButton.textContent = "Copy my message";
            }, 2000);

        } catch (error) {

            replyMessage.focus();
            replyMessage.select();

            alert("Please copy the selected message manually.");

        }

    });


    // =====================================
    // 7. REPLAY THE JOURNEY
    // =====================================

    replayButton.addEventListener("click", () => {

        greeting.classList.add("hidden");

        openGiftButton.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =====================================
    // 8. WELCOME MESSAGE
    // =====================================

    console.log("Christmas — A Journey Home");
    console.log("Sender:", senderName);
    console.log("Recipient:", recipientName || "Not specified");

});
