document.getElementById('materialForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const materialName = document.getElementById('materialName').value;
    const studyHours = document.getElementById('studyHours').value;

    if (materialName && studyHours) {
      addMaterialToList(materialName, studyHours);
      document.getElementById('materialForm').reset();
    }
  });

  function addMaterialToList(name, hours) {
    const materialList = document.getElementById('materialList');

    const materialItem = document.createElement('div');
    materialItem.className = 'material-item';
    
    materialItem.innerHTML = `
      <span class="material-name">${name}</span>
      <span class="hours">${hours} hrs/week</span>
    `;

    materialList.appendChild(materialItem);
  }
  