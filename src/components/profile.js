export function setSubmitButtonState (isFormValid, button) {
   if (isFormValid) {
      button.disabled = false;
      button.classList.remove('input__btn_disabled');
   } else {
      button.disabled = true;
      button.classList.add('input__btn_disabled');
   }
};

export function setCurrentValues(displayedName, displayedJob, name, job) {
   const currentName = displayedName.textContent;
   const currentJob = displayedJob.textContent;
   name.placeholder = currentName;
   job.placeholder = currentJob;
};

export function handleFormSubmit(displayedName, displayedJob, name, job) {
   displayedName.textContent = name.value;
   displayedJob.textContent = job.value;
};


