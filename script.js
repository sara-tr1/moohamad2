// Educational simulation. No network requests or personal data storage.
const form = document.getElementById("reportForm");
if (form) {
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  const receipt = document.getElementById("receipt");
  const count = document.getElementById("count");
  const examples = {
    lost: "هذا مثال تدريبي عن فقدان حقيبة خيالية.",
    inquiry: "هذا استفسار افتراضي عن معلومات عامة.",
    suggestion: "هذا اقتراح افتراضي لنشاط توعوي."
  };
  const selected = new URLSearchParams(location.search).get("type");
  function updateCount(){
    count.textContent = message.value.length + " / 300";
  }
  function updateExample(){
    message.value = examples[subject.value];
    updateCount();
    receipt.hidden = true;
  }
  if (Object.hasOwn(examples,selected)){
    subject.value = selected;
    updateExample();
  }
  subject.addEventListener("change", updateExample);
  message.addEventListener("input", updateCount);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    receipt.hidden = false;
    document.getElementById("receiptText").textContent =
      "تمت معالجة المثال: " + subject.options[subject.selectedIndex].text
      + " | الحالة: اكتملت المحاكاة.";
    receipt.scrollIntoView({behavior:"smooth",block:"nearest"});
  });
  form.addEventListener("reset", () => {
    receipt.hidden = true;
    setTimeout(updateCount,0);
  });
  updateCount();
}
