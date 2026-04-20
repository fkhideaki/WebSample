
function showTableError(tbody, message) {
    const tr = $('<tr>').appendTo(tbody);
    tr.append(`<td colSpan="2">${message}</td>`);
}

function loadUsers() {
    const tbody = $('#usersTable tbody');
    tbody.html('');

    fetch('GetUsers.php')
        .then(response => response.json())
        .then(data => {
            if (!Array.isArray(data)) {
                showTableError(tbody, 'データが取得できませんでした');
                return;
            }

            data.forEach(user => {
                const tr = $('<tr>').appendTo(tbody);
                tr.append(`<td>${user.id}</td>`);
                tr.append(`<td>${user.name}</td>`);
            });
        })
        .catch(error => {
            showTableError(tbody, 'エラーが発生しました');
            console.error(error);
        });
}

function main() {
    $('#refreshButton').on('click', () => {
        loadUsers();
    });

    loadUsers();
}

main();
