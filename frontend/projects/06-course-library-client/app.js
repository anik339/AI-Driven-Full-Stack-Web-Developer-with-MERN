// Frontend controller: handles browser events and communicates with the Express API.
const apiBaseUrl = window.APP_CONFIG.API_BASE_URL;
const apiOrigin = new URL(apiBaseUrl).origin;

const elements = {
  connectionStatus: document.querySelector('#connectionStatus'),
  connectionText: document.querySelector('#connectionText'),
  courseForm: document.querySelector('#courseForm'),
  courseMessage: document.querySelector('#courseMessage'),
  uploadForm: document.querySelector('#uploadForm'),
  uploadMessage: document.querySelector('#uploadMessage'),
  selectedImage: document.querySelector('#selectedImage'),
  imageUrl: document.querySelector('#imageUrl'),
  sessionMessage: document.querySelector('#sessionMessage'),
  searchForm: document.querySelector('#searchForm'),
  searchInput: document.querySelector('#searchInput'),
  courseGrid: document.querySelector('#courseGrid')
};

function showMessage(element, message, type = '') {
  element.textContent = message;
  element.classList.toggle('is-error', type === 'error');
  element.classList.toggle('is-success', type === 'success');
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    credentials: 'include', // Required when the API sets/reads cookies across origins.
    headers: {
      ...(options.body && !(options.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers
    }
  });

  const responseBody = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(responseBody.message || `Request failed (${response.status}).`);
  return responseBody;
}

async function checkApiConnection() {
  try {
    await requestJson(`${apiBaseUrl}/health`);
    elements.connectionStatus.classList.add('is-online');
    elements.connectionStatus.classList.remove('is-offline');
    elements.connectionText.textContent = 'API connected';
  } catch (error) {
    elements.connectionStatus.classList.add('is-offline');
    elements.connectionStatus.classList.remove('is-online');
    elements.connectionText.textContent = 'API unavailable';
    showMessage(elements.courseMessage, `Start the Express API first. ${error.message}`, 'error');
  }
}

function createCourseCard(course) {
  const card = document.createElement('article');
  card.className = 'course-card';

  if (course.imageUrl) {
    const image = document.createElement('img');
    image.className = 'course-image';
    image.src = `${apiOrigin}${course.imageUrl}`;
    image.alt = `${course.title} course cover`;
    card.append(image);
  } else {
    const placeholder = document.createElement('div');
    placeholder.className = 'course-image-placeholder';
    placeholder.textContent = course.title.slice(0, 2).toUpperCase();
    card.append(placeholder);
  }

  const body = document.createElement('div');
  body.className = 'course-card-body';
  const level = document.createElement('span');
  level.className = 'course-level';
  level.textContent = course.level;
  const title = document.createElement('h3');
  title.textContent = course.title;
  const description = document.createElement('p');
  description.textContent = course.description || 'No description has been added yet.';
  const instructor = document.createElement('div');
  instructor.className = 'course-instructor';
  instructor.textContent = `Instructor: ${course.instructor}`;

  const actions = document.createElement('div');
  actions.className = 'course-actions';
  const updateButton = document.createElement('button');
  updateButton.className = 'button button-secondary';
  updateButton.type = 'button';
  updateButton.textContent = 'Set Advanced';
  updateButton.addEventListener('click', () => updateCourseLevel(course.id));
  const deleteButton = document.createElement('button');
  deleteButton.className = 'button button-quiet';
  deleteButton.type = 'button';
  deleteButton.textContent = 'Delete';
  deleteButton.addEventListener('click', () => deleteCourse(course.id));
  actions.append(updateButton, deleteButton);

  body.append(level, title, description, instructor, actions);
  card.append(body);
  return card;
}

async function loadCourses(searchTerm = '') {
  elements.courseGrid.replaceChildren();
  const loading = document.createElement('p');
  loading.className = 'empty-state';
  loading.textContent = 'Loading courses…';
  elements.courseGrid.append(loading);

  try {
    const query = searchTerm ? `?search=${encodeURIComponent(searchTerm)}` : '';
    const result = await requestJson(`${apiBaseUrl}/courses${query}`);
    elements.courseGrid.replaceChildren();
    if (result.data.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'No courses found. Try another search or create a course.';
      elements.courseGrid.append(empty);
      return;
    }
    result.data.forEach((course) => elements.courseGrid.append(createCourseCard(course)));
  } catch (error) {
    elements.courseGrid.replaceChildren();
    const message = document.createElement('p');
    message.className = 'empty-state';
    message.textContent = error.message;
    elements.courseGrid.append(message);
  }
}

async function createCourse(event) {
  event.preventDefault();
  const formData = new FormData(elements.courseForm);
  const payload = Object.fromEntries(formData.entries());
  try {
    await requestJson(`${apiBaseUrl}/courses`, { method: 'POST', body: JSON.stringify(payload) });
    elements.courseForm.reset();
    elements.imageUrl.value = '';
    elements.selectedImage.textContent = 'No course image selected.';
    showMessage(elements.courseMessage, 'Course created successfully.', 'success');
    await loadCourses(elements.searchInput.value.trim());
  } catch (error) {
    showMessage(elements.courseMessage, error.message, 'error');
  }
}

async function uploadCourseImage(event) {
  event.preventDefault();
  const fileInput = document.querySelector('#courseImage');
  const file = fileInput.files[0];
  if (!file) return showMessage(elements.uploadMessage, 'Choose an image first.', 'error');

  const multipartData = new FormData();
  multipartData.append('file', file);
  try {
    // Do not add Content-Type here. The browser must add the multipart boundary.
    const result = await requestJson(`${apiBaseUrl}/uploads`, { method: 'POST', body: multipartData });
    elements.imageUrl.value = result.file.url;
    elements.selectedImage.textContent = `Image ready: ${result.file.originalName}. It will be attached to the next course you create.`;
    showMessage(elements.uploadMessage, 'Image uploaded successfully.', 'success');
    elements.uploadForm.reset();
  } catch (error) {
    showMessage(elements.uploadMessage, error.message, 'error');
  }
}

async function updateCourseLevel(courseId) {
  try {
    await requestJson(`${apiBaseUrl}/courses/${encodeURIComponent(courseId)}`, {
      method: 'PATCH', body: JSON.stringify({ level: 'Advanced' })
    });
    await loadCourses(elements.searchInput.value.trim());
  } catch (error) {
    showMessage(elements.courseMessage, error.message, 'error');
  }
}

async function deleteCourse(courseId) {
  try {
    await requestJson(`${apiBaseUrl}/courses/${encodeURIComponent(courseId)}`, { method: 'DELETE' });
    await loadCourses(elements.searchInput.value.trim());
  } catch (error) {
    showMessage(elements.courseMessage, error.message, 'error');
  }
}

async function setDemoCookie() {
  try {
    const result = await requestJson(`${apiBaseUrl}/session/demo`, { method: 'POST' });
    showMessage(elements.sessionMessage, result.message, 'success');
  } catch (error) {
    showMessage(elements.sessionMessage, error.message, 'error');
  }
}

async function checkDemoCookie() {
  try {
    const result = await requestJson(`${apiBaseUrl}/session`);
    showMessage(elements.sessionMessage, `Demo cookie valid: ${result.authenticated}`, result.authenticated ? 'success' : '');
  } catch (error) {
    showMessage(elements.sessionMessage, error.message, 'error');
  }
}

async function clearDemoCookie() {
  try {
    const result = await requestJson(`${apiBaseUrl}/session`, { method: 'DELETE' });
    showMessage(elements.sessionMessage, result.message, 'success');
  } catch (error) {
    showMessage(elements.sessionMessage, error.message, 'error');
  }
}

elements.courseForm.addEventListener('submit', createCourse);
elements.uploadForm.addEventListener('submit', uploadCourseImage);
elements.searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  loadCourses(elements.searchInput.value.trim());
});
document.querySelector('#setCookieButton').addEventListener('click', setDemoCookie);
document.querySelector('#checkCookieButton').addEventListener('click', checkDemoCookie);
document.querySelector('#clearCookieButton').addEventListener('click', clearDemoCookie);

// Initial page setup: check the API, then request the first page of course data.
checkApiConnection();
loadCourses();
