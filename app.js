(() => {
  const billingToggle = document.getElementById("billing-toggle");
  const labelMonthly = document.getElementById("label-monthly");
  const labelYearly = document.getElementById("label-yearly");
  const priceAmounts = document.querySelectorAll(".price-amount");
  const billingNotes = document.querySelectorAll(".billing-note");
  const planButtons = document.querySelectorAll(".select-plan-btn");
  const selectionStatus = document.getElementById("selection-status");

  let isYearly = false;

  function updateBillingView() {
    billingToggle.setAttribute("aria-checked", String(isYearly));
    labelMonthly.classList.toggle("is-active", !isYearly);
    labelYearly.classList.toggle("is-active", isYearly);

    for (const amountEl of priceAmounts) {
      amountEl.classList.add("is-updating");
      const nextPrice = isYearly ? amountEl.dataset.yearly : amountEl.dataset.monthly;
      window.setTimeout(() => {
        amountEl.textContent = nextPrice;
        amountEl.classList.remove("is-updating");
      }, 90);
    }

    for (const noteEl of billingNotes) {
      noteEl.textContent = isYearly
        ? noteEl.dataset.yearlyNote
        : noteEl.dataset.monthlyNote;
    }

    if (selectionStatus.dataset.selectedPlan) {
      announceSelection(selectionStatus.dataset.selectedPlan);
    }
  }

  function announceSelection(planName) {
    const card = document.querySelector(`.pricing-card[data-plan="${planName}"]`);
    if (!card) return;
    const priceEl = card.querySelector(".price-amount");
    const price = isYearly ? priceEl.dataset.yearly : priceEl.dataset.monthly;
    const cycleLabel = isYearly ? "yearly billing" : "monthly billing";
    selectionStatus.dataset.selectedPlan = planName;
    selectionStatus.textContent = `Selected ${planName} plan — $${price}/mo (${cycleLabel}).`;
  }

  billingToggle.addEventListener("click", () => {
    isYearly = !isYearly;
    updateBillingView();
  });

  labelMonthly.addEventListener("click", () => {
    if (!isYearly) return;
    isYearly = false;
    updateBillingView();
  });

  labelYearly.addEventListener("click", () => {
    if (isYearly) return;
    isYearly = true;
    updateBillingView();
  });

  for (const button of planButtons) {
    button.addEventListener("click", () => {
      const card = button.closest(".pricing-card");
      if (!card) return;
      announceSelection(card.dataset.plan || "Selected");
    });
  }
})();
