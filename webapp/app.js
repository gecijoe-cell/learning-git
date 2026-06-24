const students = [
  { name: 'Amina Yusuf', class: 'Grade 10', attendance: '98%', gpa: 3.9, status: 'Excellent' },
  { name: 'David Okoro', class: 'Grade 11', attendance: '92%', gpa: 3.4, status: 'Good' },
  { name: 'Grace Nnadi', class: 'Grade 9', attendance: '88%', gpa: 3.1, status: 'Improving' },
  { name: 'Chinedu Eze', class: 'Grade 12', attendance: '95%', gpa: 3.7, status: 'Strong' },
  { name: 'Mariam Abubakar', class: 'Grade 10', attendance: '99%', gpa: 4.0, status: 'Outstanding' },
];

const tableBody = document.querySelector('#record-table tbody');
const searchInput = document.querySelector('#search');

function renderRecords(records) {
  tableBody.innerHTML = records
    .map(
      (student) => `
        <tr>
          <td>${student.name}</td>
          <td>${student.class}</td>
          <td>${student.attendance}</td>
          <td>${student.gpa.toFixed(2)}</td>
          <td>${student.status}</td>
        </tr>
      `
    )
    .join('');
}

function filterRecords(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    renderRecords(students);
    return;
  }

  const filtered = students.filter((student) =>
    student.name.toLowerCase().includes(normalized) || student.class.toLowerCase().includes(normalized)
  );

  renderRecords(filtered);
}

searchInput.addEventListener('input', (event) => filterRecords(event.target.value));
renderRecords(students);
