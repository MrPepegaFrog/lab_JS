window.onload = function () {
  let textDiv = document.querySelector('#text');
  let authorDiv = document.querySelector('#author');
  let titleDiv = document.querySelector('#title');
  let dateDiv = document.querySelector('#date');
  let charactersDiv = document.querySelector('#characters');

  let authorSpans = authorDiv.getElementsByTagName('span');
  let author = {
    name: authorSpans[0].textContent.trim(),
    patronymic: authorSpans[1].textContent.trim(),
    surname: authorSpans[2].textContent.trim(),
  };

  let charSpans = charactersDiv.getElementsByTagName('span');
  let characters = [];
  for (let i = 0; i < charSpans.length; i++) {
    characters.push(charSpans[i].textContent.trim());
  }

  let bookObject = {
    text: textDiv.textContent.trim(),
    author: author,
    title: titleDiv.textContent.trim(),
    date: dateDiv.textContent.trim(),
    characters: characters,
  };

  console.dir(bookObject);

  let outputBlock = document.querySelector('div[align="center"]');

  let htmlContent = `
        <div style="border: 1px solid #ccc; padding: 20px; width: 60%; text-align: left; background-color: #f9f9f9;">
            <h2 style="text-align: center;">${bookObject.title}</h2>
            <p style="text-align: center;"><b>Автор:</b> ${bookObject.author.surname} ${bookObject.author.name} ${bookObject.author.patronymic}</p>
            <p style="text-align: center;"><b>Год написания:</b> ${bookObject.date}</p>
            <p><b>Действующие лица:</b> ${bookObject.characters.join(', ')}</p>
            <hr>
            <p style="text-align: justify; text-indent: 30px;">
                ${bookObject.text}
            </p>
        </div>
    `;

  outputBlock.innerHTML = htmlContent;
};
