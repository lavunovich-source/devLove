
export function handleLike (evt) {
   evt.currentTarget.classList.toggle('cell__like_active');
};

export function createHandleOpenImg (openModal) {
   return function handleOpenImg(evt) {
      const dialogImg = document.getElementById('imgDialog');
      const card = evt.currentTarget.closest('.template__cell');
      const img = card.querySelector('.cell__img').src;
      const name = card.querySelector('.cell__name').textContent;
      const dialogImage = document.querySelector('.dialog__img');
      dialogImage.src = img;
      document.querySelector('.dialog__img-name').textContent = name;
      openModal(dialogImg);
   };
};
   
export function createCard(imgValue, authorValue, pictureNameValue, fabricValue, costValue, handleLike, handleOpenImg) {
   const cellTemplate = document.querySelector('#cell-template').content;
   const cellElement = cellTemplate.querySelector('.cell').cloneNode(true);
   const likeBtn = cellElement.querySelector('.cell__like');
   const imgEl = cellElement.querySelector('.cell__img');

   cellElement.querySelector('.cell__img').src = imgValue;
   cellElement.querySelector('.cell__author').textContent = authorValue;
   cellElement.querySelector('.cell__name').textContent = pictureNameValue;
   cellElement.querySelector('.cell__fabric').textContent = fabricValue;
   cellElement.querySelector('.cell__cost').textContent = costValue;

   if (handleLike) {
      likeBtn.addEventListener('click', handleLike);
   }

   if (handleOpenImg) {
      imgEl.addEventListener('click', handleOpenImg);
   }

   return cellElement
};

export function addCard(container, card, handleLike, handleOpenImg) {
   const newCard = createCard(card.imgValue, card.authorValue, card.pictureNameValue, card.fabricValue, card.costValue, handleLike, handleOpenImg);
   container.prepend(newCard);
};

export function deleteCard (evt) {
   if (evt.target.classList.contains('cell__cross')) {
      evt.target.closest('.template__cell').remove()
   };
};
