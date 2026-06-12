const idInstanceInput = document.getElementById('idInstance');
const apiTokenInput = document.getElementById('apiTokenInstance');
const chatIdInput = document.getElementById('chatId');
const messageInput = document.getElementById('messageText');
const fileUrlInput = document.getElementById('fileUrl');
const responseOutput = document.getElementById('responseOutput');
const statusLabel = document.getElementById('connection-state');
const lastActionLabel = document.getElementById('last-action');

const buttons = document.querySelectorAll('[data-action]');

function setStatus(text, kind = 'info') {
  statusLabel.textContent = text;
  statusLabel.style.background =
    kind === 'success'
      ? 'rgba(57, 193, 124, 0.16)'
      : kind === 'danger'
        ? 'rgba(255, 92, 122, 0.16)'
        : 'rgba(45, 140, 255, 0.16)';
  statusLabel.style.color =
    kind === 'success' ? '#aff4d2' : kind === 'danger' ? '#ffc2ce' : '#afcbff';
}

function buildUrl(action) {
  const idInstance = idInstanceInput.value.trim();
  const apiToken = apiTokenInput.value.trim();

  if (!idInstance || !apiToken) {
    throw new Error('Заполните idInstance и ApiTokenInstance');
  }

  const base = `https://api.green-api.com/waInstance${idInstance}`;

  switch (action) {
    case 'getSettings':
      return `${base}/getSettings/${apiToken}`;
    case 'getStateInstance':
      return `${base}/getStateInstance/${apiToken}`;
    case 'sendMessage':
      return `${base}/sendMessage/${apiToken}`;
    case 'sendFileByUrl':
      return `${base}/sendFileByUrl/${apiToken}`;
    default:
      throw new Error('Неизвестное действие');
  }
}

function readResponse(response) {
  return response.text().then((text) => {
    if (!text) {
      return { ok: response.ok, status: response.status };
    }

    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  });
}

async function callApi(action) {
  try {
    const url = buildUrl(action);
    const options = {
      method: action === 'getStateInstance' ? 'GET' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (action === 'sendMessage') {
      const chatId = chatIdInput.value.trim();
      const message = messageInput.value.trim();

      if (!chatId || !message) {
        throw new Error('Заполните Chat ID и текст сообщения');
      }

      options.body = JSON.stringify({ chatId, message });
    }

    if (action === 'sendFileByUrl') {
      const chatId = chatIdInput.value.trim();
      const urlFile = fileUrlInput.value.trim();

      if (!chatId || !urlFile) {
        throw new Error('Заполните Chat ID и URL файла');
      }

      options.body = JSON.stringify({
        chatId,
        urlFile,
        fileName: urlFile.split('/').pop() || 'file',
      });
    }

    setStatus('Выполняю запрос…');
    lastActionLabel.textContent = action;

    const response = await fetch(url, options);
    const payload = await readResponse(response);

    responseOutput.value = typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2);

    if (!response.ok) {
      throw new Error(`Ошибка ${response.status}`);
    }

    setStatus('Запрос выполнен', 'success');
  } catch (error) {
    responseOutput.value = error.message;
    setStatus('Ошибка запроса', 'danger');
    console.error(error);
  }
}

buttons.forEach((button) => {
  button.addEventListener('click', () => callApi(button.dataset.action));
});

setStatus('Готов к работе');
