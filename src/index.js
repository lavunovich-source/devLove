// import 'core-js/stable';
// import 'regenerator-runtime/runtime';


// import '../styles/index.css';


import { openModal, closeModal, closeOnBackDropClick, closeCurrentModal } from './components/modal.js'
import { cards } from './components/cards.js'
import { createHandleOpenImg, handleLike, addCard, deleteCard } from './components/card.js'
import { setSubmitButtonState, setCurrentValues, handleFormSubmit } from './components/profile.js'

const dialogOpeners = document.querySelectorAll('.openDialogBtn');
const dialogs = document.querySelectorAll('dialog');
const profileDialog = document.querySelector('.dialog__edit-acc')
const cardDialog = document.querySelector('.dialog__add-picture')

dialogOpeners.forEach(opener => {
   opener.addEventListener('click', () => {
      const dialogId = opener.getAttribute('aria-controls');
      const dialog = document.getElementById(dialogId);
      if (dialog) {
         openModal(dialog);
      }
   });
});

document.addEventListener('click', closeCurrentModal);

dialogs.forEach(dialog => {
   dialog.addEventListener('click', closeOnBackDropClick);
});

const cellsContainer = document.querySelector('.add__cells-container');
const formAdd = document.forms.add;
const addButton = formAdd.querySelector('.input__btn_action_add');
const img = formAdd.elements.img;
const author = formAdd.elements.author;
const pictureName = formAdd.elements.name;
const fabric = formAdd.elements.fabric;
const cost = formAdd.elements.cost;
const handleOpenImg = createHandleOpenImg(openModal);

cards.forEach(card => addCard(cellsContainer, card, handleLike, handleOpenImg));

formAdd.addEventListener('submit', function (evt) {
   evt.preventDefault();
   const newCardForm = {
      imgValue: img.value,
      authorValue: author.value,
      pictureNameValue: pictureName.value, 
      fabricValue: fabric.value,
      costValue: cost.value
   };
   cards.push(newCardForm);
   addCard(cellsContainer, newCardForm, handleLike, handleOpenImg);
   closeModal(cardDialog);
   formAdd.reset();
   setSubmitButtonState(false, addButton);
});

formAdd.addEventListener('input', function(evt) {
  const isValid = img.value.length > 0 && author.value.length > 0 && pictureName.value.length > 0 && fabric.value.length > 0 && cost.value.length > 0;
  setSubmitButtonState(isValid, addButton);
});

cellsContainer.addEventListener('click', deleteCard)

const displayedName = document.querySelector('.homework__acc-author');
const displayedJob = document.querySelector('.homework__acc-job');
const formEdit = document.forms.edit;
const editButton = formEdit.querySelector('.input__btn_action_add');
const nameInput = formEdit.elements.profileName;
const jobInput = formEdit.elements.job;

setCurrentValues(displayedName, displayedJob, nameInput, jobInput);

formEdit.addEventListener('submit', function (evt) {
   evt.preventDefault();
   handleFormSubmit(displayedName, displayedJob, nameInput, jobInput);
   formEdit.reset();
   setCurrentValues(displayedName, displayedJob, nameInput, jobInput);
   setSubmitButtonState(false, editButton);
   closeModal(profileDialog);
});

formEdit.addEventListener('input', function(evt) {
   const isValid = nameInput.value.length > 0 && jobInput.value.length > 0;
   setSubmitButtonState(isValid, editButton);
});

