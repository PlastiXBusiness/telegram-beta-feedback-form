(function () {
  const config = window.FEEDBACK_FORM_CONFIG || {};
  const form = document.getElementById("feedback-form");
  const submitButton = document.getElementById("submit-button");
  const statusNode = document.getElementById("form-status");
  const sheetLink = document.getElementById("sheet-link");

  sheetLink.href = config.redirectUrl || "#";

  function setStatus(message, type) {
    statusNode.textContent = message || "";
    statusNode.className = "form-status" + (type ? " " + type : "");
  }

  function validateForm() {
    if (!form.reportValidity()) {
      setStatus("Revisa los campos obligatorios antes de enviar.", "error");
      return false;
    }

    return true;
  }

  async function submitFeedback(payload) {
    await fetch(config.appsScriptUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload)
    });
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (!config.appsScriptUrl) {
      setStatus(config.missingEndpointMessage, "error");
      return;
    }

    const data = new FormData(form);
    const payload = {
      createdAt: new Date().toISOString(),
      eventName: config.eventName || "",
      issueTitle: data.get("issueTitle") || "",
      issueType: data.get("issueType") || "",
      userPrompt: data.get("userPrompt") || "",
      botResponse: data.get("botResponse") || "",
      expectedBehavior: data.get("expectedBehavior") || "",
      impactLevel: data.get("impactLevel") || "bajo",
      consent: data.get("consent") ? "yes" : "no",
      userAgent: window.navigator.userAgent
    };

    submitButton.disabled = true;
    setStatus("Enviando feedback...", "");

    try {
      await submitFeedback(payload);

      setStatus(config.successMessage || "Feedback enviado.", "success");
      form.reset();

      window.setTimeout(function () {
        window.location.href = config.redirectUrl;
      }, 900);
    } catch (error) {
      setStatus(
        "No se pudo enviar en este momento. Puedes intentarlo de nuevo en unos segundos.",
        "error"
      );
    } finally {
      submitButton.disabled = false;
    }
  });
})();
