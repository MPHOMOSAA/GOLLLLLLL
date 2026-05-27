const quickReplies = [
  "Where to start?",
  "Daily routine",
  "About the Serum",
  "Glowing skin tips",
  "Body Butter",
  "Products",
  "About Glow Veil",
  "Founder",
  "Contact"
];

function glowGuideAnswer(input) {
  const text = input.toLowerCase();
  const serious = ["eczema", "acne", "rash", "infection", "burn", "allergy", "dermatitis", "medical", "condition", "bleeding", "pain"];
  if (serious.some((word) => text.includes(word))) {
    return "Glow Veil AI Assistant can offer general product guidance, but for serious skin concerns, it is best to speak to a dermatologist.";
  }
  if (text.includes("where") || text.includes("based") || text.includes("location") || text.includes("sandton")) {
    return "Glow Veil is based in Sandton, Johannesburg, South Africa. The brand started in 2023.";
  }
  if (text.includes("owner") || text.includes("founder") || text.includes("amara") || text.includes("creative director")) {
    return "Glow Veil was founded by Amara Mokoena, the Founder and Creative Director. She is a skincare brand founder, beauty entrepreneur, and product development specialist with a background in somatology, skincare therapy, cosmetic product development, beauty brand management, and luxury skincare client care.";
  }
  if (text.includes("contact") || text.includes("email") || text.includes("call") || text.includes("phone") || text.includes("message")) {
    return "You can reach Glow Veil through the Contact page. Share your name, email, phone number, and message, and the brand can follow up from there.";
  }
  if (text.includes("price") || text.includes("cost") || text.includes("buy") || text.includes("order") || text.includes("purchase")) {
    return "Glow Veil AI Assistant can introduce the collection and help you choose a product. For pricing, stock, and orders, please use the Contact page so Glow Veil can confirm the latest details directly.";
  }
  if (text.includes("product") || text.includes("collection") || text.includes("range")) {
    return "Glow Veil currently features four key products: Radiance Serum, Gentle Cleanser, Face Cream, and Body Butter. Together they create a soft cleanse, glow, hydrate, and nourish routine.";
  }
  if (text.includes("start") || text.includes("begin") || text.includes("routine") || text.includes("order")) {
    return "Start with the Glow Veil Gentle Cleanser, apply Radiance Serum, and finish with Face Cream. For your body, use Body Butter after showering.";
  }
  if (text.includes("glow") || text.includes("glowing") || text.includes("radiant") || text.includes("bright")) {
    return "For glowing skin, start with the Glow Veil Gentle Cleanser, then apply the Radiance Serum, and finish with the Face Cream. For your body, use the Body Butter after showering.";
  }
  if (text.includes("serum") || text.includes("radiance")) {
    return "The Glow Veil Radiance Serum is the bottle in the collection. It helps your skin look brighter, softer, and more radiant, and it belongs after cleansing and before Face Cream.";
  }
  if (text.includes("body butter") || text.includes("body")) {
    return "The Glow Veil Body Butter is made for the body. It helps the skin feel soft, smooth, and deeply nourished.";
  }
  if (text.includes("cleanser") || text.includes("cleanse")) {
    return "The Glow Veil Gentle Cleanser is the first step in your routine. It helps cleanse the skin while keeping it feeling fresh and soft.";
  }
  if (text.includes("cream") || text.includes("moistur")) {
    return "The Glow Veil Face Cream helps hydrate, nourish, and soften the skin. Use it after cleansing and serum.";
  }
  if (text.includes("sensitive") || text.includes("gentle") || text.includes("everyday") || text.includes("daily")) {
    return "Glow Veil is positioned around gentle everyday care, soft skin, hydration, and a polished self-care feeling. If your skin is highly reactive, patch testing and dermatologist advice are always wise.";
  }
  if (text.includes("business") || text.includes("company") || text.includes("who owns") || text.includes("premium")) {
    return "Glow Veil is a premium skincare brand from Sandton, Johannesburg, started in 2023 by Amara Mokoena. Its signature idea is luxury skincare for soft, radiant, nourished skin.";
  }
  if (text.includes("about") || text.includes("brand") || text.includes("slogan") || text.includes("started")) {
    return "Glow Veil is a premium skincare brand started in 2023 in Sandton, Johannesburg. Its slogan is: Reveal the glow beneath the veil.";
  }
  return "I can help with Glow Veil product guidance, routines, brand details, founder information, location, and contact steps. Try asking about the Radiance Serum bottle, Gentle Cleanser, Face Cream, Body Butter, Amara Mokoena, or the best routine for glowing skin.";
}

function createGuide(container, embedded = false) {
  if (!container) return;
  container.innerHTML = `
    <div class="chat-shell">
      <div class="chat-head">
        <div class="guide-avatar" aria-hidden="true">
          <img src="assets/images/models/glow-veil-ai-avatar.png" alt="">
        </div>
        <div>
          <h2>Glow Veil AI Assistant</h2>
          <p>Always here for your skin</p>
        </div>
      </div>
      <div class="chat-messages" data-messages>
        <div class="message bot">Any questions about Glow Veil? I am here to answer them, from products and routines to the founder and brand story.</div>
      </div>
      <div>
        <div class="quick-replies">
          ${quickReplies.map((reply) => `<button type="button" data-reply="${reply}">${reply}</button>`).join("")}
        </div>
        <form class="chat-form">
          <input type="text" placeholder="Ask Glow Veil AI Assistant..." aria-label="Ask Glow Veil AI Assistant" required>
          <button class="btn btn-primary" type="submit">Send</button>
        </form>
      </div>
    </div>
  `;

  if (embedded) container.classList.add("embedded-ready");
  const messages = container.querySelector("[data-messages]");
  const form = container.querySelector(".chat-form");
  const input = form.querySelector("input");

  function addMessage(text, sender) {
    const bubble = document.createElement("div");
    bubble.className = `message ${sender}`;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  }

  function addTypingMessage() {
    const bubble = document.createElement("div");
    bubble.className = "message bot typing";
    bubble.setAttribute("aria-label", "Glow Veil AI Assistant is typing");
    bubble.innerHTML = "<span></span><span></span><span></span>";
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  }

  function ask(question) {
    addMessage(question, "user");
    const typing = addTypingMessage();
    window.setTimeout(() => {
      typing.remove();
      addMessage(glowGuideAnswer(question), "bot");
    }, Math.min(900, 420 + question.length * 12));
  }

  container.querySelectorAll("[data-reply]").forEach((button) => {
    button.addEventListener("click", () => ask(button.dataset.reply));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = "";
    ask(question);
  });
}

const floatingChat = document.getElementById("glowChat");
createGuide(floatingChat);
document.querySelectorAll("[data-open-chat]").forEach((button) => {
  button.addEventListener("click", () => floatingChat?.classList.toggle("open"));
});

createGuide(document.getElementById("embeddedGlowGuide"), true);
