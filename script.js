let attendance = {};

function getDate(){
  return new Date().toLocaleDateString();
}

function getTime(){
  return new Date().toLocaleTimeString();
}

function checkIn(){
  const name = document.getElementById('studentName').value.trim();
  if(!name) return alert('Enter your name');

  const date = getDate();
  if(!attendance[name]){
    attendance[name] = { date, checkIn: getTime(), checkOut:'', status:'Present' };
    updateTable();
  }else{
    alert('Already checked in');
  }
}

function checkOut(){
  const name = document.getElementById('studentName').value.trim();
  if(!attendance[name]) return alert('No check-in found');

  attendance[name].checkOut = getTime();
  updateTable();
}

function updateTable(){
  const table = document.getElementById('attendanceTable');
  table.innerHTML = '';

  for(let name in attendance){
    const a = attendance[name];
    table.innerHTML += `
      <tr>
        <td>${name}</td>
        <td>${a.date}</td>
        <td>${a.checkIn}</td>
        <td>${a.checkOut}</td>
        <td>${a.status}</td>
      </tr>
    `;
  }
}
