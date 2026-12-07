var vacantes = [
  { id: 1, titulo: 'Ejecutivo de Cuenta', desc: 'Prospectación de clientes B2B, seguimiento...', area: 'Ventas', cupos: 1, publicacion: '27 de ago de 2026', estado: 'cerrada' },
  { id: 2, titulo: 'Analista de Soporte Técnico', desc: 'Atención de tickets de soporte Nivel 1 y 2, ...', area: 'Tecnología', cupos: 2, publicacion: '19 de ago de 2026', estado: 'en proceso' },
  { id: 3, titulo: 'Auxiliar Contable', desc: 'Apoyo en conciliaciones, facturación y repo...', area: 'Finanzas', cupos: 1, publicacion: '14 de jul de 2026', estado: 'abierta' }
];

var candidatos = [
  { id: 1, nombre: 'Julián Herrera', correo: 'julian.herrera@correo.com', vacanteId: 1, aplicacion: '05 de sept de 2026', entrevista: '—', estado: 'aplicado' },
  { id: 2, nombre: 'Mateo Ramírez', correo: 'mateo.ramirez@correo.com', vacanteId: 2, aplicacion: '04 de sept de 2026', entrevista: '—', estado: 'aplicado' },
  { id: 3, nombre: 'Isabella Cortés', correo: 'isabella.cortes@correo.com', vacanteId: 2, aplicacion: '01 de sept de 2026', entrevista: '2026-09-11 09:00', estado: 'en revisión' },
  { id: 4, nombre: 'Daniela Fuentes', correo: 'daniela.fuentes@correo.com', vacanteId: 1, aplicacion: '29 de ago de 2026', entrevista: '2026-09-10 10:30', estado: 'entrevistado' },
  { id: 5, nombre: 'Santiago Lozano', correo: 'santiago.lozano@correo.com', vacanteId: 2, aplicacion: '24 de ago de 2026', entrevista: '2026-09-04 14:00', estado: 'entrevistado' },
  { id: 6, nombre: 'Esteban Ruiz', correo: 'esteban.ruiz@correo.com', vacanteId: 3, aplicacion: '19 de jul de 2026', entrevista: '—', estado: 'descartado' },
  { id: 7, nombre: 'Sofía Melo', correo: 'sofia.melo@correo.com', vacanteId: 3, aplicacion: '17 de jul de 2026', entrevista: '2026-08-20 09:00', estado: 'seleccionado' }
];

function switchTab(tab) {
  var isVacantes = tab === 'vacantes';
  document.getElementById('panel-vacantes').classList.toggle('hidden', !isVacantes);
  document.getElementById('panel-candidatos').classList.toggle('hidden', isVacantes);
  document.getElementById('panel-candidatos').classList.toggle('flex', !isVacantes);

  var tabV = document.getElementById('tab-vacantes');
  var tabC = document.getElementById('tab-candidatos');
  tabV.setAttribute('aria-selected', isVacantes ? 'true' : 'false');
  tabC.setAttribute('aria-selected', !isVacantes ? 'true' : 'false');

  if (isVacantes) {
    tabV.className = 'px-4 py-2 rounded font-label text-label-lg bg-surface-container-lowest text-on-surface shadow-sm transition-colors duration-state-change';
    tabC.className = 'px-4 py-2 rounded font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change';
  } else {
    tabC.className = 'px-4 py-2 rounded font-label text-label-lg bg-surface-container-lowest text-on-surface shadow-sm transition-colors duration-state-change';
    tabV.className = 'px-4 py-2 rounded font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change';
  }
}

function estadoVacanteStyle(estado) {
  if (estado === 'abierta') return 'bg-tertiary-container text-on-tertiary-container border-tertiary-container';
  if (estado === 'en proceso') return 'bg-warning-container text-on-warning-container border-warning-container';
  return 'bg-surface-container text-on-surface-variant border-outline-variant';
}

function estadoCandidatoStyle(estado) {
  if (estado === 'seleccionado') return 'bg-tertiary-container text-on-tertiary-container border-tertiary-container';
  if (estado === 'en revisión') return 'bg-warning-container text-on-warning-container border-warning-container';
  if (estado === 'entrevistado') return 'bg-secondary-container text-on-secondary-container border-secondary-container';
  if (estado === 'descartado') return 'bg-error-container text-on-error-container border-error-container';
  return 'bg-surface-container text-on-surface-variant border-outline-variant';
}

function renderVacantes() {
  var query = (document.getElementById('search-vacantes').value || '').toLowerCase();
  var tbody = document.getElementById('tbody-vacantes');
  tbody.innerHTML = '';

  vacantes.filter(function (v) {
    return v.titulo.toLowerCase().indexOf(query) !== -1 || v.area.toLowerCase().indexOf(query) !== -1;
  }).forEach(function (v) {
    var count = candidatos.filter(function (c) { return c.vacanteId === v.id; }).length;
    var tr = document.createElement('tr');
    tr.className = 'hover:bg-surface-container-low transition-colors duration-state-change';
    tr.innerHTML =
      '<td class="px-5 py-4">' +
        '<div class="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">' + v.titulo + '</div>' +
        '<div class="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">' + v.desc + '</div>' +
      '</td>' +
      '<td class="px-5 py-4 font-body text-body-md text-on-surface"><span data-design-text-token="body-md">' + v.area + '</span></td>' +
      '<td class="px-5 py-4 font-mono text-mono-md text-on-surface tabular-nums"><span data-design-text-token="mono-md">' + v.cupos + '</span></td>' +
      '<td class="px-5 py-4 font-body text-body-md text-on-surface-variant tabular-nums"><span data-design-text-token="body-md">' + v.publicacion + '</span></td>' +
      '<td class="px-5 py-4 font-mono text-mono-md text-on-surface tabular-nums"><span data-design-text-token="mono-md">' + count + '</span></td>' +
      '<td class="px-5 py-4">' +
        '<select aria-label="Estado de ' + v.titulo + '" onchange="updateVacanteEstado(' + v.id + ', this.value)" class="rounded-full px-3 py-1 font-label text-label-md border ' + estadoVacanteStyle(v.estado) + ' focus:outline-none">' +
          '<option value="abierta"' + (v.estado === 'abierta' ? ' selected' : '') + '>abierta</option>' +
          '<option value="en proceso"' + (v.estado === 'en proceso' ? ' selected' : '') + '>en proceso</option>' +
          '<option value="cerrada"' + (v.estado === 'cerrada' ? ' selected' : '') + '>cerrada</option>' +
        '</select>' +
      '</td>' +
      '<td class="px-5 py-4 text-right whitespace-nowrap">' +
        '<button type="button" onclick="editVacante(' + v.id + ')" aria-label="Editar vacante" class="p-1.5 rounded text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-state-change">' +
          '<span class="material-symbols-outlined text-title-md" aria-hidden="true">edit</span>' +
        '</button>' +
        '<button type="button" onclick="deleteVacante(' + v.id + ')" aria-label="Eliminar vacante" class="p-1.5 rounded text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-colors duration-state-change ml-1">' +
          '<span class="material-symbols-outlined text-title-md" aria-hidden="true">delete</span>' +
        '</button>' +
      '</td>';
    tbody.appendChild(tr);
  });

  syncVacanteSelects();
}

function renderCandidatos() {
  var filterId = document.getElementById('filter-vacante').value;
  var tbody = document.getElementById('tbody-candidatos');
  tbody.innerHTML = '';

  candidatos.filter(function (c) {
    return !filterId || String(c.vacanteId) === String(filterId);
  }).forEach(function (c) {
    var vac = vacantes.find(function (v) { return v.id === c.vacanteId; });
    var vacTitle = vac ? vac.titulo : 'Vacante eliminada';
    var tr = document.createElement('tr');
    tr.className = 'hover:bg-surface-container-low transition-colors duration-state-change';
    tr.innerHTML =
      '<td class="px-5 py-4">' +
        '<div class="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">' + c.nombre + '</div>' +
        '<div class="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">' + c.correo + '</div>' +
      '</td>' +
      '<td class="px-5 py-4 font-body text-body-md text-on-surface"><span data-design-text-token="body-md">' + vacTitle + '</span></td>' +
      '<td class="px-5 py-4 font-body text-body-md text-on-surface-variant tabular-nums"><span data-design-text-token="body-md">' + c.aplicacion + '</span></td>' +
      '<td class="px-5 py-4 font-mono text-mono-md text-on-surface-variant tabular-nums"><span data-design-text-token="mono-md">' + c.entrevista + '</span></td>' +
      '<td class="px-5 py-4">' +
        '<select aria-label="Estado de ' + c.nombre + '" onchange="updateCandidatoEstado(' + c.id + ', this.value)" class="rounded-full px-3 py-1 font-label text-label-md border ' + estadoCandidatoStyle(c.estado) + ' focus:outline-none">' +
          '<option value="aplicado"' + (c.estado === 'aplicado' ? ' selected' : '') + '>aplicado</option>' +
          '<option value="en revisión"' + (c.estado === 'en revisión' ? ' selected' : '') + '>en revisión</option>' +
          '<option value="entrevistado"' + (c.estado === 'entrevistado' ? ' selected' : '') + '>entrevistado</option>' +
          '<option value="seleccionado"' + (c.estado === 'seleccionado' ? ' selected' : '') + '>seleccionado</option>' +
          '<option value="descartado"' + (c.estado === 'descartado' ? ' selected' : '') + '>descartado</option>' +
        '</select>' +
      '</td>' +
      '<td class="px-5 py-4 text-right whitespace-nowrap">' +
        '<button type="button" onclick="openEntrevistaModal(' + c.id + ')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-md hover:bg-surface-container transition-colors duration-state-change">' +
          '<span class="material-symbols-outlined text-title-md" aria-hidden="true">event</span>' +
          '<span data-design-text-token="label-md">Entrevista</span>' +
        '</button>' +
        '<button type="button" onclick="deleteCandidato(' + c.id + ')" aria-label="Eliminar candidato" class="p-1.5 rounded text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-colors duration-state-change ml-1">' +
          '<span class="material-symbols-outlined text-title-md" aria-hidden="true">delete</span>' +
        '</button>' +
      '</td>';
    tbody.appendChild(tr);
  });
}

function syncVacanteSelects() {
  var filterSel = document.getElementById('filter-vacante');
  var candSel = document.getElementById('cand-vacante');
  var prevFilter = filterSel.value;

  filterSel.innerHTML = '<option value="">Todas las vacantes</option>';
  candSel.innerHTML = '';

  vacantes.forEach(function (v) {
    var opt1 = document.createElement('option');
    opt1.value = v.id;
    opt1.textContent = v.titulo;
    filterSel.appendChild(opt1);

    var opt2 = document.createElement('option');
    opt2.value = v.id;
    opt2.textContent = v.titulo;
    candSel.appendChild(opt2);
  });

  filterSel.value = prevFilter;
}

function openVacanteModal() {
  document.getElementById('vacante-id').value = '';
  document.getElementById('form-vacante').reset();
  document.getElementById('modal-vacante-title').textContent = 'Nueva vacante';
  document.getElementById('vacante-submit-btn').querySelector('span').textContent = 'Crear vacante';
  document.getElementById('modal-vacante').showModal();
}

function editVacante(id) {
  var v = vacantes.find(function (item) { return item.id === id; });
  if (!v) return;
  document.getElementById('vacante-id').value = v.id;
  document.getElementById('vacante-titulo').value = v.titulo;
  document.getElementById('vacante-area').value = v.area;
  document.getElementById('vacante-cupos').value = v.cupos;
  document.getElementById('vacante-desc').value = v.desc;
  document.getElementById('modal-vacante-title').textContent = 'Editar vacante';
  document.getElementById('vacante-submit-btn').querySelector('span').textContent = 'Guardar cambios';
  document.getElementById('modal-vacante').showModal();
}

function saveVacante(event) {
  event.preventDefault();
  var idVal = document.getElementById('vacante-id').value;
  var titulo = document.getElementById('vacante-titulo').value.trim();
  var area = document.getElementById('vacante-area').value;
  var cupos = parseInt(document.getElementById('vacante-cupos').value, 10) || 1;
  var desc = document.getElementById('vacante-desc').value.trim() || 'Requisitos y responsabilidades principales.';

  if (idVal) {
    var existing = vacantes.find(function (v) { return String(v.id) === String(idVal); });
    if (existing) {
      existing.titulo = titulo;
      existing.area = area;
      existing.cupos = cupos;
      existing.desc = desc;
    }
  } else {
    vacantes.unshift({
      id: Date.now(),
      titulo: titulo,
      desc: desc,
      area: area,
      cupos: cupos,
      publicacion: '06 de dic de 2026',
      estado: 'abierta'
    });
  }
  closeModal('modal-vacante');
  renderVacantes();
  renderCandidatos();
}

function updateVacanteEstado(id, nuevoEstado) {
  var v = vacantes.find(function (item) { return item.id === id; });
  if (v) v.estado = nuevoEstado;
  renderVacantes();
}

function deleteVacante(id) {
  vacantes = vacantes.filter(function (v) { return v.id !== id; });
  renderVacantes();
  renderCandidatos();
}

function openCandidatoModal() {
  document.getElementById('form-candidato').reset();
  syncVacanteSelects();
  document.getElementById('modal-candidato').showModal();
}

function saveCandidato(event) {
  event.preventDefault();
  var nombre = document.getElementById('cand-nombre').value.trim();
  var correo = document.getElementById('cand-correo').value.trim();
  var vacanteId = parseInt(document.getElementById('cand-vacante').value, 10);

  candidatos.unshift({
    id: Date.now(),
    nombre: nombre,
    correo: correo,
    vacanteId: vacanteId,
    aplicacion: '06 de dic de 2026',
    entrevista: '—',
    estado: 'aplicado'
  });
  closeModal('modal-candidato');
  renderVacantes();
  renderCandidatos();
}

function updateCandidatoEstado(id, nuevoEstado) {
  var c = candidatos.find(function (item) { return item.id === id; });
  if (c) c.estado = nuevoEstado;
  renderCandidatos();
}

function deleteCandidato(id) {
  candidatos = candidatos.filter(function (c) { return c.id !== id; });
  renderVacantes();
  renderCandidatos();
}

function openEntrevistaModal(id) {
  var c = candidatos.find(function (item) { return item.id === id; });
  if (!c) return;
  document.getElementById('entrevista-cand-id').value = c.id;
  document.getElementById('entrevista-cand-label').textContent = 'Candidato: ' + c.nombre;
  document.getElementById('modal-entrevista').showModal();
}

function saveEntrevista(event) {
  event.preventDefault();
  var idVal = document.getElementById('entrevista-cand-id').value;
  var fecha = document.getElementById('entrevista-fecha').value.replace('T', ' ');
  var c = candidatos.find(function (item) { return String(item.id) === String(idVal); });
  if (c) {
    c.entrevista = fecha;
    if (c.estado === 'aplicado') c.estado = 'en revisión';
  }
  closeModal('modal-entrevista');
  renderCandidatos();
}

function closeModal(id) {
  document.getElementById(id).close();
}

renderVacantes();
renderCandidatos();
