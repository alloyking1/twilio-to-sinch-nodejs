
const form = document.getElementById("appointment-form");
const feedback = document.getElementById("feedback");
const submitButton = document.getElementById("submit-button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  feedback.textContent = "";
  feedback.className = "";
  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";

  const appointment = {
    name: form.name.value.trim(),
    phone: form.phone.value.trim(),
    date: form.date.value,
    time: form.time.value
  };

  try {
    const response = await fetch("/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(appointment)
    });

    const result = await response.json();
    
    if (!response.ok) {
      throw new Error(result.message || "Unable to book appointment.");
    }

    feedback.textContent = result.message;
    feedback.className = "success";
    form.reset();

  } catch (error) {
    feedback.textContent = error.message;
    feedback.className = "error";

  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Book Appointment";
  }
});
