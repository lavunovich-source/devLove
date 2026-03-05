let dialogEscHandler = null;

export function openModal(dialog) {
   dialog.showModal();
   document.body.classList.add('dialog__scroll-lock');

   dialogEscHandler = function(evt) {
      if (evt.key === 'Escape') {
         closeModal(dialog);
      }
   };
   document.addEventListener('keydown', dialogEscHandler);
};

export function closeModal(dialog) {
   dialog.close();
   document.body.classList.remove('dialog__scroll-lock');

   const form = dialog.querySelector('form');
   if (form) {
      form.reset();
   }

   if (dialogEscHandler) {
      document.removeEventListener('keydown', dialogEscHandler);
      dialogEscHandler = null;
   }
};

export function closeOnBackDropClick({ currentTarget, target }) {
   const dialog = currentTarget
   const isClickedOnBackDrop = target === dialog
   if (isClickedOnBackDrop) {
      closeModal(dialog);
   }
};

export function closeCurrentModal (evt) {
   if (evt.target.classList.contains('closeDialogBtn')) {
      const dialog = evt.target.closest('.dialog');
      if (dialog) {
         closeModal(dialog);
      }
   }
};
