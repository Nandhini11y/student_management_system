/*
 * Temporary frontend demonstration data only.
 * All changes live in this array and reset when the page is reloaded.
 * This demo does not save data or make API calls.
 */
const students = [
  {
    registerNumber: 'CS2026001',
    fullName: 'Aarav Mehta',
    email: 'aarav.mehta@example.edu',
    phone: '+91 98765 43210',
    gender: 'male',
    department: 'computer-science',
    year: '1',
    address: '12 Lake View Road, Chennai',
  },
  {
    registerNumber: 'BA2025008',
    fullName: 'Diya Nair',
    email: 'diya.nair@example.edu',
    phone: '+91 98765 12340',
    gender: 'female',
    department: 'business-administration',
    year: '2',
    address: '8 Palm Grove, Kochi',
  },
  {
    registerNumber: 'EE2026004',
    fullName: 'Kabir Rao',
    email: 'kabir.rao@example.edu',
    phone: '+91 98980 23456',
    gender: 'male',
    department: 'electrical-engineering',
    year: '1',
    address: '44 Green Park, Bengaluru',
  },
  {
    registerNumber: 'ME2024012',
    fullName: 'Ananya Iyer',
    email: 'ananya.iyer@example.edu',
    phone: '+91 98450 67891',
    gender: 'female',
    department: 'mechanical-engineering',
    year: '3',
    address: '21 Sunrise Avenue, Coimbatore',
  },
  {
    registerNumber: 'AH2025017',
    fullName: 'Rohan Das',
    email: 'rohan.das@example.edu',
    phone: '+91 98123 45678',
    gender: 'prefer-not-to-say',
    department: 'arts-humanities',
    year: '2',
    address: '5 Hill Street, Kolkata',
  },
];

const tableBody = document.getElementById('student-table-body');
const studentCount = document.getElementById('student-count');
const searchInput = document.getElementById('student-search');
const departmentFilter = document.getElementById('department-filter');
const yearFilter = document.getElementById('year-filter');
const studentForm = document.getElementById('student-entry-form');
const formTitle = document.getElementById('student-form-title');

let editingRegisterNumber = null;
let selectedRegisterNumber = null;

const fieldIds = {
  registerNumber: 'register-number',
  fullName: 'full-name',
  email: 'student-email',
  phone: 'student-phone',
  gender: 'student-gender',
  department: 'student-department',
  year: 'student-year',
  address: 'student-address',
};

const departmentLabels = {
  'computer-science': 'Computer Science',
  'business-administration': 'Business Administration',
  'electrical-engineering': 'Electrical Engineering',
  'mechanical-engineering': 'Mechanical Engineering',
  'arts-humanities': 'Arts & Humanities',
};

const yearLabels = {
  '1': 'First year',
  '2': 'Second year',
  '3': 'Third year',
  '4': 'Fourth year',
};

const genderLabels = {
  female: 'Female',
  male: 'Male',
  'non-binary': 'Non-binary',
  'prefer-not-to-say': 'Prefer not to say',
};

function addFeedbackRegion(container, className, role = 'status') {
  let region = container.querySelector(`[data-feedback="${className}"]`);

  if (!region) {
    region = document.createElement('p');
    region.className = `notice ${className}`;
    region.dataset.feedback = className;
    region.setAttribute('role', role);
    region.setAttribute('aria-live', role === 'alert' ? 'assertive' : 'polite');
    region.setAttribute('aria-atomic', 'true');
    container.prepend(region);
  }

  return region;
}

function showMessage(container, message, type = 'success') {
  const className = type === 'error' ? 'notice-error' : 'notice-success';
  const role = type === 'error' ? 'alert' : 'status';
  const region = addFeedbackRegion(container, className, role);
  region.textContent = message;

  container.querySelectorAll(`[data-feedback]:not([data-feedback="${className}"])`).forEach((otherRegion) => {
    otherRegion.remove();
  });
}

function getSelectedLabel(selectId, value) {
  const select = document.getElementById(selectId);
  const option = Array.from(select.options).find((item) => item.value === value);
  return option ? option.textContent.trim() : '—';
}

function createTableCell(value, className = '') {
  const cell = document.createElement('td');
  cell.textContent = value || '—';

  if (className) {
    cell.className = className;
  }

  return cell;
}

function getVisibleStudents() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const department = departmentFilter.value;
  const year = yearFilter.value;

  return students.filter((student) => {
    const matchesSearch = !query
      || student.fullName.toLocaleLowerCase().includes(query)
      || student.registerNumber.toLocaleLowerCase().includes(query);
    const matchesDepartment = !department || student.department === department;
    const matchesYear = !year || student.year === year;

    return matchesSearch && matchesDepartment && matchesYear;
  });
}

function createActionButton(label, action, student, className, accessibleLabel) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = label;
  button.dataset.action = action;
  button.dataset.registerNumber = student.registerNumber;
  button.setAttribute('aria-label', `${accessibleLabel} ${student.fullName}`);
  return button;
}

function renderStudentTable() {
  const visibleStudents = getVisibleStudents();
  tableBody.replaceChildren();

  if (visibleStudents.length === 0) {
    const emptyRow = document.createElement('tr');
    emptyRow.className = 'empty-row';
    const emptyCell = document.createElement('td');
    emptyCell.colSpan = 6;
    emptyCell.textContent = students.length === 0
      ? 'No students have been added yet.'
      : 'No students match your search and filters.';
    emptyRow.append(emptyCell);
    tableBody.append(emptyRow);
  } else {
    visibleStudents.forEach((student) => {
      const row = document.createElement('tr');
      row.append(
        createTableCell(student.registerNumber),
        createTableCell(student.fullName),
        createTableCell(student.email),
        createTableCell(departmentLabels[student.department] || student.department),
        createTableCell(yearLabels[student.year] || student.year),
      );

      const actionsCell = document.createElement('td');
      actionsCell.append(
        createActionButton('View', 'view', student, 'action-button', 'View details for'),
        document.createTextNode(' '),
        createActionButton('Edit', 'edit', student, 'button-edit', 'Edit'),
        document.createTextNode(' '),
        createActionButton('Delete', 'delete', student, 'button-delete', 'Delete'),
      );
      row.append(actionsCell);
      tableBody.append(row);
    });
  }

  const visibleCount = visibleStudents.length;
  const totalCount = students.length;
  studentCount.textContent = visibleCount === totalCount
    ? `Showing ${totalCount} ${totalCount === 1 ? 'student' : 'students'}`
    : `Showing ${visibleCount} of ${totalCount} students`;
}

function updateDashboardStatistics() {
  const values = {
    'total-students': students.length,
    departments: new Set(students.map((student) => student.department)).size,
    'first-year-students': students.filter((student) => student.year === '1').length,
    'second-year-students': students.filter((student) => student.year === '2').length,
  };

  Object.entries(values).forEach(([name, value]) => {
    const statistic = document.querySelector(`[data-stat="${name}"]`);
    if (statistic) statistic.textContent = String(value);
  });
}

function showStudentDetails(student) {
  if (!student) return;

  selectedRegisterNumber = student.registerNumber;
  const values = {
    'Register Number': student.registerNumber,
    'Full Name': student.fullName,
    Email: student.email,
    Phone: student.phone,
    Gender: genderLabels[student.gender] || student.gender,
    Department: departmentLabels[student.department] || student.department,
    Year: yearLabels[student.year] || student.year,
    Address: student.address,
  };

  document.querySelectorAll('#student-details .details-list > div').forEach((item) => {
    const label = item.querySelector('dt')?.textContent.trim();
    const value = item.querySelector('dd');
    if (value && Object.hasOwn(values, label)) {
      value.textContent = values[label] || 'Not provided';
    }
  });

  const description = document.querySelector('#student-details .section-description');
  if (description) description.textContent = `Profile for ${student.fullName}.`;
}

function clearStudentDetails() {
  selectedRegisterNumber = null;
  document.querySelectorAll('#student-details .details-list dd').forEach((value) => {
    value.textContent = '—';
  });

  const description = document.querySelector('#student-details .section-description');
  if (description) description.textContent = 'Select a student record to view their full profile.';
}

function refreshDashboard() {
  renderStudentTable();
  updateDashboardStatistics();

  const selectedStudent = students.find((student) => student.registerNumber === selectedRegisterNumber);
  if (selectedStudent) {
    showStudentDetails(selectedStudent);
  } else if (students.length > 0) {
    showStudentDetails(students[0]);
  } else {
    clearStudentDetails();
  }
}

function readStudentForm() {
  return Object.fromEntries(
    Object.entries(fieldIds).map(([fieldName, id]) => {
      const field = document.getElementById(id);
      return [fieldName, field.value.trim()];
    }),
  );
}

function validateStudent(student) {
  const requiredFields = [
    ['registerNumber', 'Register Number'],
    ['fullName', 'Full Name'],
    ['email', 'Email'],
    ['department', 'Department'],
    ['year', 'Year'],
  ];

  Object.values(fieldIds).forEach((id) => {
    document.getElementById(id).removeAttribute('aria-invalid');
  });

  for (const [fieldName, label] of requiredFields) {
    if (!student[fieldName]) {
      const field = document.getElementById(fieldIds[fieldName]);
      field.setAttribute('aria-invalid', 'true');
      field.focus();
      return `${label} is required.`;
    }
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(student.email)) {
    const emailField = document.getElementById(fieldIds.email);
    emailField.setAttribute('aria-invalid', 'true');
    emailField.focus();
    return 'Enter a valid email address.';
  }

  const normalizedRegisterNumber = student.registerNumber.toLocaleLowerCase();
  const duplicate = students.some((existingStudent) => {
    const isCurrentRecord = editingRegisterNumber
      && existingStudent.registerNumber === editingRegisterNumber;
    return !isCurrentRecord
      && existingStudent.registerNumber.toLocaleLowerCase() === normalizedRegisterNumber;
  });

  if (duplicate) {
    const registerField = document.getElementById(fieldIds.registerNumber);
    registerField.setAttribute('aria-invalid', 'true');
    registerField.focus();
    return 'That register number is already in use.';
  }

  return '';
}

function setFormMode(isEditing, student = null) {
  editingRegisterNumber = isEditing && student ? student.registerNumber : null;
  formTitle.textContent = isEditing ? 'Edit student' : 'Add a student';
  studentForm.querySelector('[type="submit"]').textContent = isEditing ? 'Update student' : 'Save student';

  if (isEditing && student) {
    Object.entries(fieldIds).forEach(([fieldName, id]) => {
      document.getElementById(id).value = student[fieldName] || '';
    });
  } else {
    studentForm.reset();
  }
}

function handleStudentFormReset() {
  editingRegisterNumber = null;
  formTitle.textContent = 'Add a student';
  studentForm.querySelector('[type="submit"]').textContent = 'Save student';
  Object.values(fieldIds).forEach((id) => {
    document.getElementById(id).removeAttribute('aria-invalid');
  });
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

function handleStudentFormSubmit(event) {
  event.preventDefault();
  const student = readStudentForm();
  const errorMessage = validateStudent(student);
  const formPanel = document.getElementById('student-form');

  if (errorMessage) {
    showMessage(formPanel, errorMessage, 'error');
    return;
  }

  if (editingRegisterNumber) {
    const index = students.findIndex((item) => item.registerNumber === editingRegisterNumber);
    if (index === -1) {
      showMessage(formPanel, 'This student could not be found. Please try again.', 'error');
      setFormMode(false);
      return;
    }

    students[index] = student;
    selectedRegisterNumber = student.registerNumber;
    setFormMode(false);
    showMessage(formPanel, `${student.fullName}’s record was updated.`, 'success');
  } else {
    students.push(student);
    selectedRegisterNumber = student.registerNumber;
    setFormMode(false);
    showMessage(formPanel, `${student.fullName} was added to the temporary demo list.`, 'success');
  }

  refreshDashboard();
}

function handleStudentAction(event) {
  const button = event.target.closest('button[data-action]');
  if (!button || !tableBody.contains(button)) return;

  const student = students.find((item) => item.registerNumber === button.dataset.registerNumber);
  if (!student) return;

  if (button.dataset.action === 'view') {
    showStudentDetails(student);
    scrollToSection('student-details');
  }

  if (button.dataset.action === 'edit') {
    setFormMode(true, student);
    scrollToSection('student-form');
    document.getElementById(fieldIds.fullName).focus({ preventScroll: true });
  }

  if (button.dataset.action === 'delete') {
    const confirmed = window.confirm(`Delete ${student.fullName} (${student.registerNumber})?`);
    if (!confirmed) return;

    const index = students.findIndex((item) => item.registerNumber === student.registerNumber);
    students.splice(index, 1);
    if (editingRegisterNumber === student.registerNumber) setFormMode(false);
    refreshDashboard();
    showMessage(document.getElementById('students'), `${student.fullName} was deleted from the temporary demo list.`, 'success');
  }
}

function addTemporaryDataNotice() {
  const studentPanel = document.getElementById('students');
  const notice = document.createElement('p');
  notice.className = 'notice notice-info';
  notice.textContent = 'Demo only: these sample records are temporary and reset when this page reloads.';
  notice.setAttribute('role', 'note');
  studentPanel.querySelector('.panel-heading').after(notice);
}

function initializeDashboard() {
  if (!tableBody || !studentForm || !searchInput || !departmentFilter || !yearFilter) return;

  studentForm.noValidate = true;
  studentForm.addEventListener('submit', handleStudentFormSubmit);
  studentForm.addEventListener('reset', handleStudentFormReset);
  studentForm.addEventListener('input', (event) => {
    event.target.removeAttribute('aria-invalid');
  });
  studentForm.addEventListener('change', (event) => {
    event.target.removeAttribute('aria-invalid');
  });

  const filterForm = document.querySelector('.filter-bar');
  filterForm.addEventListener('submit', (event) => event.preventDefault());
  filterForm.addEventListener('input', renderStudentTable);
  filterForm.addEventListener('change', renderStudentTable);
  tableBody.addEventListener('click', handleStudentAction);

  addTemporaryDataNotice();
  refreshDashboard();
}

initializeDashboard();
