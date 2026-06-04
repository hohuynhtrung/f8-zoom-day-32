let fileSystem = [
  {
    id: 1,
    name: "app",
    type: "folder",
    isOpen: true,
    children: [
      {
        id: 2,
        name: "blog",
        type: "folder",
        isOpen: false,
        children: [
          { id: 3, name: "page.js", type: "file" },
          { id: 4, name: "loading.js", type: "file" },
          { id: 5, name: "error.js", type: "file" },
        ],
      },
      {
        id: 6,
        name: "dashboard",
        type: "folder",
        isOpen: false,
        children: [
          { id: 7, name: "page.js", type: "file" },
          { id: 8, name: "layout.js", type: "file" },
          { id: 9, name: "loading.js", type: "file" },
        ],
      },
      { id: 10, name: "layout.js", type: "file" },
      { id: 11, name: "page.js", type: "file" },
    ],
  },
  {
    id: 13,
    name: "components",
    type: "folder",
    isOpen: false,
    children: [
      { id: 14, name: "Header.jsx", type: "file" },
      { id: 15, name: "Footer.jsx", type: "file" },
    ],
  },
  {
    id: 17,
    name: "hooks",
    type: "folder",
    isOpen: false,
    children: [
      {
        id: 100,
        name: "custom",
        type: "folder",
        isOpen: false,
        children: [
          { id: 101, name: "useAuth.js", type: "file" },
          { id: 102, name: "useTheme.js", type: "file" },
        ],
      },
      { id: 18, name: "useFetch.js", type: "file" },
      { id: 19, name: "useLocalStorage.js", type: "file" },
    ],
  },
  {
    id: 20,
    name: "public",
    type: "folder",
    isOpen: false,
    children: [
      { id: 21, name: "favicon.ico", type: "file" },
      { id: 22, name: "logo.svg", type: "file" },
    ],
  },
  {
    id: 24,
    name: "tests",
    type: "folder",
    isOpen: false,
    children: [
      {
        id: 25,
        name: "unit",
        type: "folder",
        isOpen: false,
        children: [
          { id: 26, name: "button.test.js", type: "file" },
          { id: 27, name: "helper.test.js", type: "file" },
        ],
      },
      { id: 103, name: "setup.js", type: "file" },
      { id: 104, name: "config.js", type: "file" },
    ],
  },
  {
    id: 40,
    name: "styles",
    type: "folder",
    isOpen: false,
    children: [
      { id: 41, name: "main.css", type: "file" },
      { id: 42, name: "variables.css", type: "file" },
    ],
  },
  {
    id: 43,
    name: "utils",
    type: "folder",
    isOpen: false,
    children: [
      { id: 44, name: "format.js", type: "file" },
      { id: 45, name: "validate.js", type: "file" },
    ],
  },
  {
    id: 46,
    name: "services",
    type: "folder",
    isOpen: false,
    children: [
      { id: 47, name: "api.js", type: "file" },
      { id: 48, name: "auth.js", type: "file" },
    ],
  },
  {
    id: 49,
    name: "config",
    type: "folder",
    isOpen: false,
    children: [
      { id: 50, name: "database.json", type: "file" },
      { id: 51, name: "server.json", type: "file" },
    ],
  },
  {
    id: 52,
    name: "constants",
    type: "folder",
    isOpen: false,
    children: [
      { id: 53, name: "theme.js", type: "file" },
      { id: 54, name: "routes.js", type: "file" },
    ],
  },
  { id: 34, name: "empty-folder", type: "folder", isOpen: false, children: [] },
  { id: 35, name: "package.json", type: "file" },
  { id: 36, name: "README.md", type: "file" },
  { id: 37, name: "next.config.js", type: "file" },
  { id: 38, name: "jsconfig.json", type: "file" },
  { id: 39, name: ".gitignore", type: "file" },
];

let selectedId = null;
let contextMenuTargetId = null;

const fileTree = document.getElementById("file-tree");
const contextMenu = document.getElementById("context-menu");
const rename = document.getElementById("menu-rename");
const remove = document.getElementById("menu-delete");
const collapseBtn = document.getElementById("collapse");

function renderTree(items, container) {
  container.innerHTML = "";
  items.forEach((item) => {
    // Tạo element cho file/folder
    const itemElement = document.createElement("div");
    itemElement.className = `tree-item ${item.type} ${item.isOpen ? "active" : ""} ${item.id === selectedId ? "selected" : ""}`;

    const iconElement = document.createElement("i");
    if (item.type === "folder") {
      iconElement.className = `fa-solid fa-folder${item.isOpen ? "-open" : ""}`;
    } else {
      iconElement.className = getFileIconClass(item.name);
    }
    itemElement.appendChild(iconElement);

    let isRename =
      item.id === contextMenuTargetId &&
      contextMenu.dataset.action === "rename";

    if (isRename) {
      const input = document.createElement("input");
      input.className = "rename-input";
      input.type = "text";
      input.value = item.name;

      input.addEventListener("click", (e) => {
        e.stopPropagation();
      });

      setTimeout(() => {
        input.focus();
        input.select();
      }, 100);

      const saveRename = () => {
        if (input.value.trim() !== "") {
          item.name = input.value.trim();
        }
        contextMenuTargetId = null;
        contextMenu.dataset.action = "";
        render();
      };

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") saveRename();
        if (e.key === "Escape") {
          contextMenuTargetId = null;
          contextMenu.dataset.action = "";
          render();
        }
      });
      input.addEventListener("blur", saveRename);
      itemElement.appendChild(input);
    } else {
      const nameElement = document.createElement("span");
      nameElement.textContent = item.name;
      itemElement.appendChild(nameElement);
    }

    //Lắng nghe sự kiện click
    itemElement.addEventListener("click", (e) => {
      e.stopPropagation(); // Ngăn sự kiện nổi bọt lên các thư mục cha
      selectedId = item.id;

      if (item.type === "folder") {
        item.isOpen = !item.isOpen;
      }

      render();
    });

    //Lắng nghe sự kiện chuột phải
    itemElement.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      e.stopPropagation();
      selectedId = item.id;
      contextMenuTargetId = item.id;

      render();
      showMenu(e.pageX, e.pageY);
    });

    container.appendChild(itemElement);

    //Dệ quy render con nếu là thư mục và đang mở
    if (item.type === "folder" && item.isOpen && item.children) {
      const childrenContainer = document.createElement("div");
      childrenContainer.className = "children-container";

      renderTree(item.children, childrenContainer);
      container.appendChild(childrenContainer);
    }
  });
}

function collapseFolders(items) {
  items.forEach((item) => {
    if (item.type === "folder") {
      item.isOpen = false;

      if (item.children && item.children.length > 0) {
        collapseFolders(item.children);
      }
    }
  });
}

collapseBtn.addEventListener("click", () => {
  collapseFolders(fileSystem);
  render();
});

function getFileIconClass(fileName) {
  const name = fileName.toLowerCase();

  if (name.endsWith(".js")) {
    return "fa-brands fa-js-square text-javascript";
  }
  if (name.endsWith(".jsx")) {
    return "fa-brands fa-react text-react";
  }
  if (name.endsWith(".css") || name.endsWith(".css")) {
    return "fa-brands fa-css3 text-css";
  }
  if (name.endsWith(".json")) {
    return "fa-brands fa-node-js text-json";
  }
  if (name.endsWith(".md")) {
    return "fa-regular fa-file-lines text-md";
  }
  if (
    name.endsWith(".ico") ||
    name.endsWith(".svg") ||
    name.endsWith(".jpg") ||
    name.endsWith(".png")
  ) {
    return "fa-regular fa-file-image text-image";
  }

  return "fa-solid fa-file text-default";
}

function render() {
  renderTree(fileSystem, fileTree);
  contextMenu.style.display = "none";
}

function showMenu(x, y) {
  contextMenu.style.display = "block";
  contextMenu.style.left = `${x}px`;
  contextMenu.style.top = `${y}px`;
}

document.addEventListener("click", () => {
  contextMenu.style.display = "none";
});

// Hàm tìm kiếm item theo id trong cây thư mục
function findItemById(id, items) {
  for (let item of items) {
    if (item.id === id) return item;
    if (item.children) {
      const found = findItemById(id, item.children);
      if (found) return found;
    }
  }
  return null;
}

// Hàm xóa item theo id trong cây thư mục
function deleteItemById(id, items) {
  const index = items.findIndex((item) => item.id === id);
  if (index !== -1) {
    items.splice(index, 1);
    return true;
  }
  for (let item of items) {
    if (item.children) {
      const deleted = deleteItemById(id, item.children);
      if (deleted) return true;
    }
  }
  return false;
}

rename.addEventListener("click", (e) => {
  e.stopPropagation();
  contextMenu.style.display = "none";
  contextMenu.dataset.action = "rename";
  render();
});

remove.addEventListener("click", (e) => {
  e.stopPropagation();
  contextMenu.style.display = "none";
  if (contextMenuTargetId) {
    const itemDelete = findItemById(contextMenuTargetId, fileSystem);
    if (itemDelete) {
      const confirmDelete = confirm(
        `Are you sure you want to delete this "${itemDelete.name}" ${itemDelete.type === "folder" ? "folder" : "file"}?`,
      );
      if (confirmDelete) {
        deleteItemById(contextMenuTargetId, fileSystem);
        contextMenuTargetId = null;
        render();
      }
    }
  }
});

render();
