const reports = [
    ['actuacion', 'Actuación provisoria'], ['agenda', 'Agenda'], ['historia', 'Historia académica'],
    ['inasistencias', 'Inasistencias'], ['mis-inscripciones', 'Mis inscripciones'],
    ['evaluaciones', 'Cronograma de evaluaciones'], ['comisiones', 'Oferta de comisiones'],
    ['plan', 'Plan de estudios'], ['titulo', 'Seguimiento de solicitud de título'],
    ['titulo-secretaria', 'Seguimiento de solicitud de título en la Secretaría de Educación'],
    ['tesis', 'Seguimiento de tesis'], ['readmision', 'Reporte de solicitudes de readmisión'],
    ['avance', 'Promedio y porcentaje de avance en la carrera'],
];
const surveys = [['encuestas-pendientes', 'Encuestas pendientes'], ['encuestas-respondidas', 'Encuestas respondidas']];
const procedures = [
    ['orientacion', 'Orientación'], ['constancias', 'Solicitar constancias y certificados'],
    ['preinscripcion', 'Preinscripción a propuestas'], ['certificacion', 'Solicitar certificación'],
    ['optativa', 'Reasignar optativa'], ['becas', 'Convocatorias a becas'],
    ['diploma', 'Descargar analítico y diploma digital'],
    ['ingreso', 'Requisitos de ingreso'], ['boleto', 'Boleto estudiantil'],
];
const profileTabs = [
    ['personal', 'Datos personales'], ['domicilio', 'Domicilio'], ['contacto', 'Datos de contacto'],
    ['estudios', 'Estudios'], ['laborales', 'Datos laborales'], ['tecnologia', 'Tecnología'],
    ['deportes', 'Deportes'], ['idiomas', 'Idiomas'], ['salud', 'Datos de salud'],
    ['preferencias', 'Preferencias de institución y propuesta'], ['docente', 'Actuación docente'],
    ['profesional', 'Actuación profesional'], ['allegados', 'Allegados'], ['discapacidad', 'Discapacidad'],
];
const publicPages = [
    ['acceso', 'Acceso'], ['fechas-examen', 'Fechas de Examen'],
    ['horarios-cursadas', 'Horarios de Cursadas'], ['validar-certificados', 'Validador de Certificados'],
    ['ayuda-acceso', 'Ayuda'],
];
const rows = plan.flatMap(module => module.rows);
const historyGroups = [
    ['Cursadas', [
        ['promocionada', 'Promocionada'], ['cursada-aprobada', 'Aprobada'],
        ['cursada-desaprobada', 'Desaprobada'], ['cursada-ausente', 'Ausente / Libre'],
        ['en-curso', 'En curso'],
    ]],
    ['Exámenes', [
        ['examen-aprobado', 'Aprobado'], ['examen-desaprobado', 'Desaprobado'],
        ['examen-ausente', 'Ausente'],
    ]],
    ['Reconocimientos', [
        ['equivalencia-aprobada', 'Equivalencias aprobadas'],
        ['equivalencia-desaprobada', 'Equivalencias desaprobadas'],
        ['resolucion', 'Aprobaciones por resolución'], ['creditos', 'Créditos'],
    ]],
];
const historyPresets = [
    ['en-curso', 'Materias en curso', ['en-curso']],
    ['materias-aprobadas', 'Materias aprobadas', ['promocionada', 'cursada-aprobada', 'examen-aprobado', 'equivalencia-aprobada', 'resolucion']],
    ['cursadas-aprobadas', 'Cursadas aprobadas', ['promocionada', 'cursada-aprobada']],
    ['todos', 'Historia completa'],
];
const headers = ['Actividad', 'Tipo', 'Año', 'Período', 'Nota', 'Origen', 'Créditos'];
const average = '8.00';
const main = document.querySelector('main');
const nav = document.querySelector('#menu');
const dialog = document.querySelector('#detalle');
const accessUser = '43406038';
const accessPassword = 'pepepepe2002';
const sessionKey = 'portal-sesion-local';
let signedIn = false;
try {
    signedIn = sessionStorage.getItem(sessionKey) === 'activa';
} catch {
    // El acceso puede mantenerse en memoria si el navegador bloquea el almacenamiento.
}

function setSession(active) {
    signedIn = active;
    try {
        if (active) sessionStorage.setItem(sessionKey, 'activa');
        else sessionStorage.removeItem(sessionKey);
    } catch {
        // En archivos locales algunos navegadores bloquean el almacenamiento.
    }
}

function readState(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

function persist(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch {
        return false;
    }
}

const profile = {
    cuil: '', elegido: '', genero: 'Masculino', identidad: 'Varón', estado: 'Soltero',
    hijos: 'No tiene', familiares: 'No tiene', turno: 'Noche', pueblos: 'No',
    'internet-casa': true, 'internet-trabajo': true, 'internet-movil': true,
    deporte: true, 'deporte-0': true, 'idioma-0': 'Bueno', 'idioma-1': 'Desconoce',
    'idioma-2': 'Desconoce', 'idioma-3': 'Desconoce', 'idioma-4': 'Básico',
    discapacidad: 'No presento ninguna condición que implique discapacidad',
    ...readState('portal-perfil', {}),
};
if (profile.estado === 'Soltero/a') profile.estado = 'Soltero';
if (profile.estado === 'Casado/a') profile.estado = 'Casado';
for (const key of ['hijos', 'familiares']) {
    if (profile[key] === '0') profile[key] = 'No tiene';
    if (profile[key] === '3+') profile[key] = '3 o más';
}
let coursesMode = false;
const identity = { nombre: 'Pablo', apellido: 'Arienti' };
const accountName = (identity.nombre + ' ' + identity.apellido).toUpperCase();
const programId = 'tecnicatura';
const proposals = {
    'cpu-eeyn': 'Cpu - eeyn',
    'cpu-tpi-tri-lcd': 'Cpu - tpi - tri - lcd',
    [programId]: 'Tecnicatura universitaria en programación informática',
};
const savedProposal = readState('portal-propuesta', programId);
let selectedProposal = Object.hasOwn(proposals, savedProposal) ? savedProposal : programId;
const proposalPicker = document.querySelector('#propuesta');
const periods = [
    { title: 'UNSAM · 2do. Cuatrimestre Unificado 2026', type: 'Cuatrimestre', start: '2026-07-03', end: '2026-12-28', registration: ['2026-07-03', '2026-12-01'] },
    { title: 'ECYT · 2do. Cuatrimestre 2026', type: 'Cuatrimestre', start: '2026-08-03', end: '2026-12-19', registration: ['2026-07-27', '2026-07-31'] },
    { title: 'ECYT · Verano 2027', type: 'Intensivo', start: '2027-02-01', end: '2027-02-28', registration: ['2026-11-24', '2026-11-27'] },
];

function escapeText(value) {
    const characters = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(value ?? '').replace(/[&<>"']/g, character => characters[character]);
}

function link(id, label, current) {
    return `<a href="#${id}"${id === current ? ' aria-current="page"' : ''}>${label}</a>`;
}

function group(label, items, current) {
    const active = items.some(([id]) => id === current);
    return `<details name="encabezado"><summary${active ? ' class="active"' : ''}>${label}</summary>
        <div class="subnav">${items.map(([id, title]) => link(id, title, current)).join('')}</div></details>`;
}

function renderNav(current) {
    const inProfile = profileTabs.some(([id]) => id === current);
    const profileLink = link('personal', 'Mis datos personales', inProfile ? 'personal' : current);
    if (coursesMode) {
        nav.innerHTML = [
            link('cursos', 'Inscripción a cursos', current), link('examen-cursos', 'Inscripción a examen', current),
            group('Trámites', procedures, current), group('Reportes', reports, current),
            profileLink, link('salir-cursos', 'Salir de cursos', current),
        ].join('');
    } else {
        nav.innerHTML = [
            link('materias', 'Inscripción a Materias', current), link('examenes', 'Inscripción a Exámenes', current),
            group('Reportes', reports, current), group('Encuestas', surveys, current),
            group('Trámites', procedures, current), profileLink, link('cursos', 'Cursos', current),
        ].join('');
    }
    document.querySelector('#perfil').textContent = coursesMode ? 'Perfil: Cursos' : 'Perfil: Alumno';
}

function heading(title, actions = '') {
    return `<div class="heading"><h1>${title}</h1>${actions}</div>`;
}

function publicScreen(route) {
    if (route === 'acceso') {
        return `<div class="access-layout">
            <section class="access-form" aria-labelledby="acceso-titulo">
                <h1 id="acceso-titulo">Ingresá tus datos</h1>
                <form id="ingreso-form" method="post">
                    <label for="usuario">Usuario</label>
                    <input id="usuario" name="usuario" inputmode="numeric" autocomplete="username" required>
                    <label for="clave">Contraseña</label>
                    <input id="clave" name="clave" type="password" autocomplete="current-password" required>
                    <button class="button access-submit" type="submit">Ingresar</button>
                    <p class="access-error" id="acceso-error" role="alert" hidden></p>
                </form>
                <a class="access-help" href="#ayuda-acceso">¿Olvidaste tu contraseña o sos un usuario nuevo?</a>
            </section>
            <section class="access-info">
                <h2>SIU Guaraní</h2>
                <p>Algunas de las cosas que podés hacer con este sistema son:</p>
                <ul><li>Consultar el plan de tu propuesta.</li>
                    <li>Consultar tu historia académica.</li>
                    <li>Actualizar tus datos personales.</li></ul>
                <p class="muted">Acceso local.</p>
            </section>
        </div>`;
    }
    const title = publicPages.find(([id]) => id === route)[1];
    const descriptions = {
        'fechas-examen': 'ECYT · Diciembre 2026. Del 30/11/2026 al 19/12/2026.',
        'horarios-cursadas': 'No hay horarios de cursadas cargados.',
        'validar-certificados': 'La validación de certificados no está disponible en el portal local.',
        'ayuda-acceso': 'Usá el usuario y la contraseña configurados para este portal local.',
    };
    return heading(title) + `<p class="notice">${descriptions[route]}</p>`;
}

function planTable(activities, showDetails = true) {
    const columnLabels = showDetails ? [...headers, 'Correlativas'] : headers;
    return `<div class="table-wrap" tabindex="0" role="region" aria-label="Tabla de actividades">
        <table><thead><tr>${columnLabels.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
        <tbody>${activities.map(row => `<tr>${row.map((cell, index) =>
            `<td${index === 4 ? ' class="grade"' : ''}>${escapeText(cell)}</td>`).join('')}
            ${showDetails ? `<td class="correlativas"><button type="button" class="btn-ver" data-row="${rows.indexOf(row)}" aria-label="Ver correlativas de ${escapeText(row[0])}">Ver</button></td>` : ''}</tr>`).join('')}
        </tbody></table></div>`;
}

function planScreen() {
    if (selectedProposal !== programId) {
        return `${heading('Plan de estudio')}<p class="notice">No hay un plan cargado para ${escapeText(proposals[selectedProposal])}.</p>`;
    }
    const exports = `<div class="actions">
        <button class="button" id="imprimir">Imprimir / PDF</button>
        <button class="button" id="exportar">Exportar CSV</button>
    </div>`;
    return `${heading('Plan de estudio', exports)}
        <div class="propuestas">
            <span class="program"><strong>Propuesta</strong> ${proposals[programId]}</span>
            <span><strong>Plan</strong> (2008) 2006</span>
            <span><strong>Versión</strong> 1</span>
        </div>
        <div class="buttons actions">
            <button class="btn-expand" data-modules="expandir">Expandir</button>
            <button class="btn-collapse" data-modules="contraer">Contraer</button>
        </div>
        <section class="plan-block" aria-labelledby="plan-basico">
            <h2 id="plan-basico">Plan básico</h2>
            <div class="plan-modules">
                ${plan.map(module => `<details class="module" open>
                    <summary class="module-header">${escapeText(module.title)}</summary>${planTable(module.rows)}
                </details>`).join('')}
            </div>
        </section>
        <ul class="average"><li>Promedio con aplazos <strong>${average}</strong></li>
        <li>Promedio sin aplazos <strong>${average}</strong></li></ul>`;
}

function dateLabel(date) {
    return date.split('-').reverse().join('/');
}

function dateRange(start, end) {
    return `<span><strong>Inicio</strong> <time datetime="${start}">${dateLabel(start)}</time></span>
        <span><strong>Finalización</strong> <time datetime="${end}">${dateLabel(end)}</time></span>`;
}

function homeScreen(isAgenda = false) {
    const agenda = `<section>
        <h2>Períodos lectivos</h2>
        ${periods.map(({ title, type, start, end, registration }, index) => `<article class="period">
            <h3>${title}</h3>
            <dl>
                <div><dt>Tipo</dt><dd>${type}</dd></div>
                <div><dt>Período lectivo</dt><dd>${dateRange(start, end)}</dd></div>
                <div><dt>Inscripción</dt><dd>${dateRange(...registration)}</dd></div>
            </dl>
            <button type="button" class="button" data-calendar="${index}">Agendalo</button>
        </article>`).join('')}
        <h2>Turnos de examen</h2>
        <article class="period"><h3>ECYT · Diciembre 2026</h3><p class="period-dates">${dateRange('2026-11-30', '2026-12-19')}</p></article>
    </section>`;
    if (isAgenda) return heading('Agenda') + agenda;
    return `${heading('Hola ' + accountName)}
    <p class="campus-link"><a href="https://campus.cin.edu.ar/course/index.php">Ver la oferta del Campus Virtual Universitario Nacional</a></p>
    <div class="home-columns">${agenda}
        <section><h2>Encuestas pendientes</h2><p class="notice">No hay encuestas pendientes para completar.</p></section>
    </div>`;
}

function provisionalScreen() {
    return heading('Actuación provisoria') + ['Cursadas', 'Promociones', 'Exámenes'].map(title =>
        `<section class="provisional-section"><h2>${title}</h2>
        <p class="notice">No hay información sobre actuaciones provisorias en ${title.toLowerCase()}.</p></section>`
    ).join('');
}

function registrationScreen(route) {
    const isCourse = route === 'cursos';
    const isExam = route !== 'materias' && !isCourse;
    const title = isCourse ? 'Inscripción a cursos' : isExam ? 'Inscripción a exámenes' : 'Inscripción a materias';
    const offer = isCourse ? 'las comisiones disponibles' : isExam ? 'las mesas disponibles' : 'las comisiones y subcomisiones disponibles';
    const listing = isCourse
        ? `<div class="search"><input id="buscar" type="search" placeholder="Buscar tipo de curso…" aria-label="Buscar tipo de curso">
            <button class="button" id="limpiar" aria-label="Limpiar búsqueda">×</button></div>
            <p class="notice" id="resultados" aria-live="polite">No hay cursos disponibles.</p>`
        : '<p class="notice">No hay actividades disponibles para inscribirse.</p>';
    return `${heading(title)}<div class="split">
        <section class="card"><h2>${isCourse ? 'Buscar cursos' : 'Actividades disponibles'}</h2>${listing}</section>
        <section class="card" id="inscripcion"><h2>Comenzar inscripción</h2>
        <p>Seleccioná ${isCourse ? 'un curso' : 'una actividad'} para ver ${offer}.</p></section>
    </div>`;
}

function historyScreen() {
    const title = heading('Historia académica');
    if (selectedProposal !== programId) {
        return title + '<p class="notice">No hay información académica cargada para esta propuesta.</p>';
    }
    return `${title}
        <section class="card history-shortcuts" aria-labelledby="consultas">
            <h2 id="consultas">Consultas habituales</h2>
            <div class="actions">${historyPresets.map(([id, label]) =>
                `<button type="button" class="button" data-history="${id}">${label}</button>`).join('')}</div>
        </section>
        <div class="split">
            <section class="card history-filters" aria-labelledby="filtros">
                <h2 id="filtros">Filtrar por</h2>
                <div class="actions">
                    <button type="button" class="button" data-history="todos">Todos</button>
                    <button type="button" class="button" data-history="ninguno">Ninguno</button>
                </div>
                ${historyGroups.map(([label, filters]) => `<fieldset><legend>${label}</legend>
                    ${filters.map(([id, text]) =>
                        `<label><input type="checkbox" name="history-filter" value="${id}">${text}</label>`).join('')}
                </fieldset>`).join('')}
            </section>
            <section class="card" aria-labelledby="resultados-titulo">
                <h2 id="resultados-titulo">Resultados</h2>
                <div id="historia-resultados" aria-live="polite">
                    <p class="muted">Elegí una consulta habitual o seleccioná filtros para ver los resultados.</p>
                </div>
            </section>
        </div>`;
}

function updateHistory(preset) {
    const boxes = [...main.querySelectorAll('[name="history-filter"]')];
    if (preset !== undefined) {
        const filters = historyPresets.find(([id]) => id === preset)?.[2] ?? [];
        boxes.forEach(box => { box.checked = preset === 'todos' || filters.includes(box.value); });
    }
    const selected = new Set(boxes.filter(box => box.checked).map(box => box.value));
    const target = document.querySelector('#historia-resultados');
    if (!selected.size) {
        target.innerHTML = '<p class="muted">Elegí una consulta habitual o seleccioná filtros para ver los resultados.</p>';
        return;
    }
    const activities = rows.filter(([, , , , grade, origin]) => {
        if (origin === 'Promoción') return selected.has('promocionada');
        if (grade.includes('(Aprobado)')) return selected.has(origin === 'Examen' ? 'examen-aprobado' : 'cursada-aprobada');
        return false;
    });
    target.innerHTML = activities.length
        ? `<p class="muted">Actividades encontradas · ${activities.length}</p>${planTable(activities, false)}`
        : '<p class="notice">No hay registros cargados para los filtros seleccionados.</p>';
}

function reportScreen(route) {
    if (route === 'actuacion') return provisionalScreen();
    if (surveys.some(([id]) => id === route)) return surveysScreen(route);
    if (procedures.some(([id]) => id === route)) return procedureScreen(route);
    if (route === 'agenda') return homeScreen(true);
    if (route === 'historia') return historyScreen();
    const entries = [...reports, ...surveys, ...procedures];
    const title = entries.find(([id]) => id === route)[1];
    let content = 'No hay registros cargados para esta sección.';
    if (route === 'avance' && selectedProposal !== programId) {
        content = 'No hay información académica cargada para esta propuesta.';
    } else if (route === 'avance') {
        const completed = rows.filter(row => row[4]).length;
        const progress = new Intl.NumberFormat('es-AR', { style: 'percent' }).format(completed / rows.length);
        content = `<p>Actividades con nota · ${completed} de ${rows.length} (${progress})</p>
            <p>Promedio con aplazos · ${average}</p><p>Promedio sin aplazos · ${average}</p>`;
    }
    return `${heading(title)}<section class="card">${content}</section>`;
}

function render() {
    let route = location.hash.slice(1) || (signedIn ? 'inicio' : 'acceso');
    if (route === 'cerrar-sesion') {
        setSession(false);
        coursesMode = false;
        if (dialog.open) dialog.close();
        route = 'acceso';
        history.replaceState(null, '', '#acceso');
    }
    const isPublic = publicPages.some(([id]) => id === route);
    if (!signedIn && !isPublic) {
        route = 'acceso';
        history.replaceState(null, '', '#acceso');
    }
    const publicView = !signedIn || isPublic;
    header.classList.toggle('public-header', publicView);
    document.querySelector('.account').hidden = publicView;
    document.querySelector('.profile').hidden = publicView;
    document.querySelector('.brand').setAttribute('href', publicView ? '#acceso' : '#inicio');
    header.querySelectorAll('.header-menu[open]').forEach(menu => { menu.open = false; });
    if (publicView) {
        nav.innerHTML = publicPages.map(([id, title]) => link(id, title, route)).join('');
        main.innerHTML = publicScreen(route);
        document.title = publicPages.find(([id]) => id === route)[1] + ' - UNSAM';
        return;
    }
    if (route === 'salir-cursos') {
        coursesMode = false;
        history.replaceState(null, '', '#plan');
        route = 'plan';
    }
    if (route === 'cursos' || route === 'examen-cursos') coursesMode = true;
    if (route === 'materias' || route === 'examenes') coursesMode = false;

    if (route === 'inicio') {
        coursesMode = false;
        main.innerHTML = homeScreen();
    } else if (route === 'configuracion') {
        main.innerHTML = settingsScreen();
    } else if (route === 'mensajes') {
        main.innerHTML = heading('Mensajes') + '<p class="notice">No hay mensajes en el portal local.</p>';
    } else if (['materias', 'examenes', 'cursos', 'examen-cursos'].includes(route)) {
        main.innerHTML = registrationScreen(route);
    } else if (profileTabs.some(([id]) => id === route)) {
        main.innerHTML = profileScreen(route);
    } else if (route !== 'plan' && [...reports, ...surveys, ...procedures].some(([id]) => id === route)) {
        main.innerHTML = reportScreen(route);
    } else {
        route = 'plan';
        main.innerHTML = planScreen();
    }
    renderNav(route);
    document.title = main.querySelector('h1').textContent + ' - UNSAM';
}

function exportPlan() {
    const values = [headers, ...rows].map(row => row.map(cell => '"' + String(cell).replaceAll('"', '""') + '"').join(';'));
    downloadFile('plan-de-estudio.csv', 'text/csv;charset=utf-8', ['\ufeff', values.join('\r\n')]);
}

function exportPeriod(index) {
    const { title, start, end } = periods[index];
    const compactDate = date => date.replaceAll('-', '');
    const nextDay = new Date(end + 'T00:00:00Z');
    nextDay.setUTCDate(nextDay.getUTCDate() + 1);
    const timestamp = new Date().toISOString().replace(/[:-]|\.\d{3}/g, '');
    const content = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Portal academico local//ES',
        'BEGIN:VEVENT', 'UID:periodo-' + start + '-' + index + '@portal.local', 'DTSTAMP:' + timestamp,
        'DTSTART;VALUE=DATE:' + compactDate(start), 'DTEND;VALUE=DATE:' + compactDate(nextDay.toISOString().slice(0, 10)),
        'SUMMARY:' + title, 'END:VEVENT', 'END:VCALENDAR', '',
    ].join('\r\n');
    downloadFile('periodo-' + start + '.ics', 'text/calendar;charset=utf-8', [content]);
}

function downloadFile(filename, type, contents) {
    const file = new Blob(contents, { type });
    const url = URL.createObjectURL(file);
    const download = document.createElement('a');
    download.href = url;
    download.download = filename;
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

main.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { modules, row, calendar, history: historyPreset } = button.dataset;
    if (handleSectionButton(button)) return;
    if (modules) {
        main.querySelectorAll('.module').forEach(details => { details.open = modules === 'expandir'; });
    } else if (row !== undefined) {
        const activity = rows[Number(row)];
        document.querySelector('#detalle-contenido').innerHTML = `<h2 id="titulo-dialogo">Correlativas</h2>
            <p><strong>${escapeText(activity[0])}</strong></p><p>El plan proporcionado no incluye los requisitos de correlatividad de esta actividad.</p>`;
        dialog.setAttribute('aria-labelledby', 'titulo-dialogo');
        dialog.showModal();
    } else if (button.id === 'imprimir') {
        const modules = [...main.querySelectorAll('.module')];
        const wasOpen = modules.map(details => details.open);
        modules.forEach(details => { details.open = true; });
        window.addEventListener('afterprint', () => {
            modules.forEach((details, index) => { details.open = wasOpen[index]; });
        }, { once: true });
        window.print();
    } else if (button.id === 'exportar') {
        exportPlan();
    } else if (calendar !== undefined) {
        exportPeriod(Number(calendar));
    } else if (historyPreset !== undefined) {
        updateHistory(historyPreset);
    } else if (button.id === 'limpiar') {
        const search = document.querySelector('#buscar');
        search.value = '';
        document.querySelector('#resultados').textContent = 'No hay cursos disponibles.';
        search.focus();
    }
});

main.addEventListener('input', event => {
    if (event.target.id !== 'buscar') return;
    document.querySelector('#resultados').textContent = event.target.value.trim()
        ? 'No se encontraron cursos.' : 'No hay cursos disponibles.';
});

main.addEventListener('change', event => {
    if (event.target.name === 'history-filter') updateHistory();
    if (event.target.id === 'boleto-comprobado') {
        document.querySelector('#boleto-inicio').disabled = !event.target.checked;
        document.querySelector('#boleto-estado').textContent = '';
    }
});

main.addEventListener('reset', event => {
    if (event.target.id === 'encuestas-form') document.querySelector('#encuestas-tabla').innerHTML = surveyedTable(surveyHistory);
});
dialog.addEventListener('submit', handleRequestSubmit);
main.addEventListener('submit', event => {
    if (event.target.id === 'ingreso-form') {
        event.preventDefault();
        const form = event.target;
        const button = form.querySelector('button[type="submit"]');
        if (button.disabled) return;

        const values = new FormData(form);
        const error = document.querySelector('#acceso-error');
        if (values.get('usuario') !== accessUser || values.get('clave') !== accessPassword) {
            error.textContent = 'El usuario o la contraseña son incorrectos.';
            error.hidden = false;
            document.querySelector('#clave').value = '';
            document.querySelector('#clave').focus();
            return;
        }

        error.hidden = true;
        button.disabled = true;
        button.textContent = 'Ingresando…';
        setTimeout(() => {
            if (!form.isConnected) return;

            setSession(true);
            if (Object.hasOwn(proposals, profile.settings?.propuesta)) {
                selectedProposal = profile.settings.propuesta;
                proposalPicker.value = selectedProposal;
            }
            history.replaceState(null, '', profile.settings?.perfil === 'Cursos' ? '#cursos' : '#inicio');
            render();
            main.focus();
        }, 900);
        return;
    }
    handleSectionSubmit(event);
});

document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault();
    main.focus();
});
const header = document.querySelector('.header');
document.addEventListener('click', event => {
    const open = header.querySelector('details[open]');
    if (open && (!open.contains(event.target) || event.target.closest('a'))) open.open = false;
});
header.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = header.querySelector('details[open]');
    if (!open) return;
    open.open = false;
    open.querySelector('summary').focus();
});
window.addEventListener('hashchange', () => {
    render();
    main.focus();
});
document.querySelector('#nombre-cuenta').textContent = accountName;
proposalPicker.innerHTML = proposalOptions(selectedProposal);
proposalPicker.value = selectedProposal;
proposalPicker.addEventListener('change', () => {
    selectedProposal = proposalPicker.value;
    persist('portal-propuesta', selectedProposal);
    render();
});
render();
