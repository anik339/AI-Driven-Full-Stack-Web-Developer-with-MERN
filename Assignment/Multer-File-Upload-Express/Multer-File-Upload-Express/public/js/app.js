const singleForm = document.querySelector("#single-upload-form");
const multipleForm = document.querySelector("#multiple-upload-form");

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const MAX_FILES = 5;

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function showStatus(element, message, type = "info") {
  element.textContent = message;
  element.className = `status status--${type}`;
}

function renderUploadedFiles(statusElement, files, message) {
  statusElement.replaceChildren();
  statusElement.className = "status status--success";

  const heading = document.createElement("p");
  heading.textContent = message;
  statusElement.append(heading);

  const list = document.createElement("ul");
  list.className = "status__list";

  files.forEach((file) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = file.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${file.originalName} (${formatFileSize(file.sizeBytes)})`;
    item.append(link);
    list.append(item);
  });

  statusElement.append(list);
}

function updateSelectedFiles(input, output, allowMultiple) {
  const selectedFiles = Array.from(input.files);

  if (selectedFiles.length === 0) {
    output.textContent = allowMultiple ? "No files selected." : "No file selected.";
    return;
  }

  output.textContent = selectedFiles
    .map((file) => `${file.name} — ${formatFileSize(file.size)}`)
    .join(" | ");
}

async function submitUpload(form, endpoint, statusElement, submitButton) {
  const fileInput = form.querySelector('input[type="file"]');
  const selectedFiles = Array.from(fileInput.files);

  if (selectedFiles.length === 0) {
    showStatus(statusElement, "Please choose a file before uploading.", "error");
    return;
  }

  if (selectedFiles.length > MAX_FILES) {
    showStatus(statusElement, `Please select no more than ${MAX_FILES} files.`, "error");
    return;
  }

  const oversizedFile = selectedFiles.find((file) => file.size > MAX_FILE_SIZE_BYTES);
  if (oversizedFile) {
    showStatus(statusElement, `${oversizedFile.name} is larger than the 5 MB limit.`, "error");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Uploading...";
  showStatus(statusElement, "Uploading your file(s)...");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body: new FormData(form),
    });
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "The upload could not be completed.");
    }

    renderUploadedFiles(statusElement, result.files, result.message);
    form.reset();
    updateSelectedFiles(fileInput, form.querySelector(".selected-files"), fileInput.multiple);
  } catch (error) {
    showStatus(statusElement, error.message || "A network error occurred. Please try again.", "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = endpoint === "/api/upload/single"
      ? "Upload single file"
      : "Upload multiple files";
  }
}

singleForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitUpload(
    singleForm,
    "/api/upload/single",
    document.querySelector("#single-status"),
    singleForm.querySelector('button[type="submit"]')
  );
});

multipleForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitUpload(
    multipleForm,
    "/api/upload/multiple",
    document.querySelector("#multiple-status"),
    multipleForm.querySelector('button[type="submit"]')
  );
});

document.querySelector("#single-file").addEventListener("change", (event) => {
  updateSelectedFiles(event.currentTarget, document.querySelector("#single-selected"), false);
});

document.querySelector("#multiple-files").addEventListener("change", (event) => {
  updateSelectedFiles(event.currentTarget, document.querySelector("#multiple-selected"), true);
});
