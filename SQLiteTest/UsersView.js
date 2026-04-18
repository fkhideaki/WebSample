
function getTableBody() {
    return document.querySelector('#usersTable tbody');
}

function clearUsersTable() {
    const tbody = getTableBody();
    tbody.innerHTML = '';
}

function showTableError(tbody, message) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');

    cell.colSpan = 2;
    cell.textContent = message;

    row.appendChild(cell);
    tbody.appendChild(row);
}

function addCell(row, val) {
    const cell = document.createElement('td');
    cell.textContent = val;
    row.appendChild(cell);
}

function appendUser(user, tbody) {
    const row = document.createElement('tr');
    addCell(row, user.id);
    addCell(row, user.name);
    tbody.appendChild(row);
}

function loadUsers() {
    clearUsersTable();
    const tbody = getTableBody();

    fetch('GetUsers.php')
        .then(response => response.json())
        .then(data => {
            if (!Array.isArray(data)) {
                showTableError(tbody, 'データが取得できませんでした');
                return;
            }

            data.forEach(user => {
                appendUser(user, tbody);
            });
        })
        .catch(error => {
            showTableError(tbody, 'エラーが発生しました');
            console.error(error);
        });
}

function main() {
    const refreshButton = document.getElementById('refreshButton');
    if (refreshButton) {
        refreshButton.addEventListener('click', loadUsers);
    }

    loadUsers();
}

main();
