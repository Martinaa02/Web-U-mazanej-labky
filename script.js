const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

const setMenuState = (isOpen) => {
  mainNav.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Zavrieť menu" : "Otvoriť menu");
};

menuToggle.addEventListener("click", () => {
  setMenuState(!mainNav.classList.contains("is-open"));
});

menuToggle.addEventListener("keydown", (event) => {
  if (event.key === " ") {
    event.preventDefault();
    setMenuState(!mainNav.classList.contains("is-open"));
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
    setMenuState(false);
    menuToggle.focus();
  }
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuState(false);
  }
});

const reservationForm = document.querySelector("#reservation-form");

if (reservationForm) {
  const dateInput = reservationForm.querySelector("#reservation-date");
  const timeInput = reservationForm.querySelector("#reservation-time");
  const guestsInput = reservationForm.querySelector("#reservation-guests");
  const nameInput = reservationForm.querySelector("#reservation-name");
  const emailInput = reservationForm.querySelector("#reservation-email");
  const phoneInput = reservationForm.querySelector("#reservation-phone");
  const consentInput = reservationForm.querySelector("#reservation-consent");
  const errorMessage = reservationForm.querySelector("#reservation-error");
  const successMessage = reservationForm.querySelector("#reservation-success");

  const setFieldError = (field, message) => {
    const errorElement = document.querySelector(`#${field.id}-error`);
    field.classList.toggle("is-invalid", Boolean(message));
    field.setAttribute("aria-invalid", String(Boolean(message)));
    if (errorElement) errorElement.textContent = message;
  };

  const clearFieldErrors = () => {
    reservationForm.querySelectorAll(".is-invalid").forEach((field) => {
      field.classList.remove("is-invalid");
      field.setAttribute("aria-invalid", "false");
    });
    reservationForm.querySelectorAll(".field-error").forEach((fieldError) => {
      fieldError.textContent = "";
    });
  };

  const validateField = (field) => {
    if (field === nameInput) {
      setFieldError(field, field.value.trim() ? "" : "Zadajte meno a priezvisko.");
    } else if (field === guestsInput) {
      const guests = Number(field.value);
      if (!field.value) {
        setFieldError(field, "Zadajte počet osôb.");
      } else if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
        setFieldError(field, "Počet osôb musí byť od 1 do 20.");
      } else {
        setFieldError(field, "");
      }
    } else if (field === emailInput) {
      setFieldError(field, field.validity.valid && field.value ? "" : "Zadajte platnú e-mailovú adresu.");
    } else if (field === phoneInput) {
      const phone = field.value.trim();
      const digits = phone.replace(/\D/g, "");
      const phoneAllowed = /^\+?[0-9][0-9\s]*$/.test(phone);
      if (!phone) {
        setFieldError(field, "Zadajte telefónne číslo.");
      } else if (!phoneAllowed || digits.length < 7 || digits.length > 15) {
        setFieldError(field, "Zadajte platné telefónne číslo.");
      } else {
        setFieldError(field, "");
      }
    } else if (field === dateInput) {
      if (!field.value) {
        setFieldError(field, "Vyberte dátum návštevy.");
      } else {
        const date = new Date(`${field.value}T12:00:00`);
        if (date < new Date(`${toLocalDateValue(new Date())}T00:00:00`)) {
          setFieldError(field, "Rezervácia nesmie byť v minulosti.");
        } else if (date.getDay() === 1) {
          setFieldError(field, "V pondelok je kaviareň zatvorená.");
        } else {
          setFieldError(field, "");
        }
      }
    } else if (field === timeInput) {
      setFieldError(field, field.value ? "" : "Vyberte čas návštevy.");
    } else if (field === consentInput) {
      setFieldError(field, field.checked ? "" : "Musíte súhlasiť s pravidlami kaviarne.");
    }
  };

  const toLocalDateValue = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const today = new Date();
  dateInput.min = toLocalDateValue(today);

  const getOpeningHours = (dateValue) => {
    if (!dateValue) return null;

    const date = new Date(`${dateValue}T12:00:00`);
    const day = date.getDay();
    if (day === 1) return null;

    return day === 5 || day === 6
      ? { open: 10 * 60, close: 20 * 60 }
      : { open: 10 * 60, close: 19 * 60 };
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
  };

  const updateTimeOptions = () => {
    timeInput.innerHTML = '<option value="">Vyberte čas</option>';
    errorMessage.textContent = "";
    successMessage.textContent = "";

    const hours = getOpeningHours(dateInput.value);
    if (!hours) {
      timeInput.setAttribute("disabled", "");
      return;
    }

    timeInput.removeAttribute("disabled");
    errorMessage.textContent = "";

    const now = new Date();
    for (let minutes = hours.open; minutes <= hours.close - 90; minutes += 30) {
      const optionDate = new Date(`${dateInput.value}T${formatTime(minutes)}:00`);
      if (dateInput.value === toLocalDateValue(now) && optionDate <= now) continue;

      const option = document.createElement("option");
      option.value = formatTime(minutes);
      option.textContent = formatTime(minutes);
      timeInput.append(option);
    }

  };

  dateInput.addEventListener("change", () => {
    updateTimeOptions();
    validateField(dateInput);
  });

  let hasSubmitted = false;

  reservationForm.addEventListener("input", (event) => {
    if (hasSubmitted && event.target.matches("input, select")) {
      validateField(event.target);
    }
    if (event.target === consentInput && consentInput.checked) {
      setFieldError(consentInput, "");
    }
    errorMessage.textContent = "";
    successMessage.textContent = "";
  });

  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hasSubmitted = true;
    errorMessage.textContent = "";
    successMessage.textContent = "";

    clearFieldErrors();
    [nameInput, guestsInput, emailInput, dateInput, phoneInput, timeInput, consentInput].forEach(validateField);

    const invalidField = reservationForm.querySelector(".is-invalid");
    if (invalidField) {
      errorMessage.textContent = "! Prosím, vyplňte správne všetky povinné údaje.";
      invalidField.focus();
      return;
    }

    const guests = Number(guestsInput.value);
    if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
      setFieldError(guestsInput, "Počet osôb musí byť od 1 do 20.");
      errorMessage.textContent = "! Prosím, vyplňte správne všetky povinné údaje.";
      guestsInput.focus();
      return;
    }

    const hours = getOpeningHours(dateInput.value);
    if (!hours) {
      setFieldError(dateInput, "V pondelok je kaviareň zatvorená.");
      errorMessage.textContent = "! Prosím, vyplňte správne všetky povinné údaje.";
      dateInput.focus();
      return;
    }

    const [hoursPart, minutesPart] = timeInput.value.split(":").map(Number);
    const selectedMinutes = hoursPart * 60 + minutesPart;
    const reservationDate = new Date(`${dateInput.value}T${timeInput.value}:00`);
    const now = new Date();

    if (reservationDate <= now) {
      setFieldError(timeInput, "Vyberte budúci čas návštevy.");
      errorMessage.textContent = "! Prosím, vyplňte správne všetky povinné údaje.";
      timeInput.focus();
      return;
    }

    if (selectedMinutes < hours.open || selectedMinutes > hours.close - 90) {
      setFieldError(timeInput, "Vyberte čas v rámci otváracích hodín.");
      errorMessage.textContent = "! Prosím, vyplňte správne všetky povinné údaje.";
      timeInput.focus();
      return;
    }

    errorMessage.textContent = "";
    successMessage.textContent = "✓ Ďakujeme! Vaša testovacia rezervácia bola úspešne vytvorená.";
  });

  updateTimeOptions();
}

const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const galleryLightbox = document.querySelector("#gallery-lightbox");

if (galleryItems.length && galleryLightbox) {
  const lightboxImage = galleryLightbox.querySelector(".gallery-lightbox-image");
  const closeButton = galleryLightbox.querySelector(".gallery-lightbox-close");
  const previousButton = galleryLightbox.querySelector(".gallery-lightbox-previous");
  const nextButton = galleryLightbox.querySelector(".gallery-lightbox-next");
  let currentGalleryIndex = 0;
  let lastGalleryTrigger = null;
  let previousBodyOverflow = "";

  const showGalleryImage = (index) => {
    currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const image = galleryItems[currentGalleryIndex].querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
  };

  const closeGalleryLightbox = () => {
    galleryLightbox.hidden = true;
    galleryLightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = previousBodyOverflow;
    lastGalleryTrigger?.focus();
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      lastGalleryTrigger = item;
      previousBodyOverflow = document.body.style.overflow;
      showGalleryImage(index);
      galleryLightbox.hidden = false;
      galleryLightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", closeGalleryLightbox);
  previousButton.addEventListener("click", () => showGalleryImage(currentGalleryIndex - 1));
  nextButton.addEventListener("click", () => showGalleryImage(currentGalleryIndex + 1));

  galleryLightbox.addEventListener("click", (event) => {
    if (event.target === galleryLightbox) closeGalleryLightbox();
  });

  galleryLightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeGalleryLightbox();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showGalleryImage(currentGalleryIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showGalleryImage(currentGalleryIndex + 1);
    } else if (event.key === "Tab") {
      const buttons = [closeButton, previousButton, nextButton];
      const currentButtonIndex = buttons.indexOf(document.activeElement);
      if (event.shiftKey && currentButtonIndex === 0) {
        event.preventDefault();
        nextButton.focus();
      } else if (!event.shiftKey && currentButtonIndex === buttons.length - 1) {
        event.preventDefault();
        closeButton.focus();
      }
    }
  });
}
