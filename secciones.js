const profileForms = {
    personal: [
        ['', [
            ['apellido', 'Apellido', { readonly: true, getValue: () => identity.apellido.toUpperCase() }],
            ['nombre', 'Nombres', { readonly: true, getValue: () => identity.nombre.toUpperCase() }],
            ['elegido', 'Nombre de pila elegido'],
            ['tipo', 'Tipo de documento', { readonly: true, getValue: () => 'Documento Nacional de Identidad' }],
            ['documento', 'Número de documento', { readonly: true, getValue: () => accessUser }],
            ['cuil', 'Número de CUIL (sin guiones)', { readonly: true }],
            ['genero', 'Género', { options: ['Masculino', 'Femenino', 'Otro'] }],
            ['identidad', 'Identidad de género y diversidad', { options: ['Varón', 'Mujer', 'No binario', 'Otra'] }],
        ]],
        ['Situación familiar', [
            ['estado', 'Estado civil', { options: ['Soltero', 'Casado', 'Otro'] }],
            ['unido', '¿Estás unido de hecho?', { type: 'checkbox' }],
            ['hijos', 'Cantidad de hijos', { options: ['No tiene', '1', '2', '3 o más'] }],
            ['familiares', 'Cantidad de familiares a cargo', { options: ['No tiene', '1', '2', '3 o más'] }],
            ['padre', 'Situación de tu padre', { options: ['Vive', 'Falleció', 'Desconoce'] }],
            ['madre', 'Situación de tu madre', { options: ['Vive', 'Falleció', 'Desconoce'] }],
        ]],
        ['Turno preferido', [['turno', 'Turno preferido', { options: ['Mañana', 'Tarde', 'Noche'] }]]],
        ['Pueblos originarios', [['pueblos', '¿Pertenecés a algún pueblo originario?', { options: ['No', 'Sí'] }]]],
    ],
    domicilio: [
        ['Domicilio durante el período de clases', addressFields()],
        ['Domicilio de procedencia', addressFields('origen-')],
    ],
    laborales: [['Situación laboral', [
        ['actividad-laboral', 'Condición de actividad durante la semana pasada', { options: ['Trabajó al menos una hora (incluye a los que no trabajaron por licencia, vacaciones, enfermedad)', 'Buscó trabajo', 'No trabajó ni buscó trabajo'] }],
        ['ocupacion', 'Esa ocupación es', { options: ['Permanente (incluye fijo, estable, de planta)', 'Temporal', 'Otra'] }],
        ['horas', 'Horas semanales de trabajo', { options: ['Menos de 35 horas', '35 o más horas'] }],
        ['relacion-trabajo', 'Relación del trabajo con tu propuesta', { options: ['Total', 'Parcial', 'Ninguna'] }],
        ['tarea', 'Describí la tarea que realizás'],
    ]]],
    tecnologia: [['Accedés a Internet', [
        ['internet-casa', 'En tu casa'], ['internet-trabajo', 'En el trabajo'],
        ['internet-universidad', 'En la universidad'], ['internet-movil', 'En dispositivos móviles'],
        ['internet-otro', 'En otro lugar'],
    ].map(checkField)]],
    deportes: [
        ['', [['deporte', '¿Practicás deportes?', { type: 'checkbox' }]]],
        ['¿Dónde practicás?', [['lugar-uni', 'En la universidad'], ['lugar-gim', 'En un gimnasio privado'], ['lugar-par', 'Particular'], ['lugar-otro', 'Otros lugares']].map(checkField)],
        ['¿Qué practicás?', ['Fútbol', 'Básquet', 'Vóley', 'Natación', 'Tenis', 'Gimnasia', 'Handball', 'Otros'].map((name, index) => checkField(['deporte-' + index, name]))],
    ],
    idiomas: [['Conocimiento de idiomas', [
        ...['Inglés', 'Alemán', 'Francés', 'Italiano', 'Portugués', 'Chino'].map((name, index) => ['idioma-' + index, name, { options: languageLevels() }]),
        ['idioma-otro', 'Otro'], ['nivel-otro', 'Nivel otro idioma', { options: languageLevels() }],
    ]]],
    salud: [
        ['Datos de salud', [
            ['cobertura', 'Cobertura de salud', { options: ['Carece de cobertura de salud', 'Como afiliado voluntario (a obra social o prepaga)', 'Otorgada por la universidad (por ser estudiante)', 'Por ser familiar a cargo', 'Por su propio trabajo'] }],
            ['obra-social', 'Nombre de obra social o prepaga'],
            ['sangre', 'Grupo sanguíneo', { options: ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−'] }],
            ['observaciones', 'Observaciones'], ['celiaco', '¿Sos celíaco?', { type: 'checkbox' }],
        ]],
        ['Contacto de emergencia', [
            ['emergencia-nombre', 'Nombre y apellido'],
            ['emergencia-tipo', 'Tipo de teléfono', { options: ['Celular', 'Fijo'] }],
            ['emergencia-telefono', 'Teléfono', { type: 'tel' }],
            ['emergencia-relacion', 'Tipo de relación', { options: ['Padre', 'Madre', 'Pareja', 'Otro'] }],
        ]],
    ],
    preferencias: [['¿Cómo conociste la institución?', [['conocio', '¿Cómo conociste la institución?']]]],
    discapacidad: [['Condición de Discapacidad', [['discapacidad', 'Condición de Discapacidad', {
        type: 'radio', options: ['No presento ninguna condición que implique discapacidad', 'Declaro condición de discapacidad'],
    }]]]],
};

const profileLists = {
    contacto: { columns: [['tipo', 'Tipo'], ['contacto', 'Contacto']], add: 'Agregar contacto', empty: 'No has ingresado contactos.' },
    estudios: { columns: [['nivel', 'Nivel'], ['institucion', 'Institución / Colegio'], ['titulo', 'Título']], add: 'Agregar estudio', empty: 'No has ingresado estudios.' },
    docente: { columns: [['institucion', 'Institución'], ['cargo', 'Cargo']], add: 'Agregar antecedente', empty: 'No has ingresado antecedentes docentes.' },
    profesional: { columns: [['institucion', 'Institución'], ['cargo', 'Cargo']], add: 'Agregar antecedente', empty: 'No has ingresado antecedentes profesionales.' },
    allegados: { columns: [['nombre', 'Apellido y nombres'], ['relacion', 'Relación']], add: 'Agregar allegado', empty: 'No has ingresado allegados.' },
};

function checkField([key, label]) {
    return [key, label, { type: 'checkbox' }];
}

function languageLevels() {
    return ['Desconoce', 'Básico', 'Bueno', 'Muy bueno', 'Avanzado'];
}

function addressFields(prefix = '') {
    return [
        ['calle', 'Calle'], ['numero', 'Número'], ['piso', 'Piso'], ['unidad', 'Unidad'],
        ['localidad', 'Localidad'], ['postal', 'Código postal'], ['barrio', 'Barrio'],
        ...(prefix ? [] : [
            ['vivienda', 'Tipo de vivienda', { options: ['Propia', 'Alquilada', 'Otros'] }],
            ['convive', '¿Con quién vivís durante este período?', { options: ['Solo/a', 'Con familia de origen', 'Con otras personas'] }],
        ]),
    ].map(([key, ...rest]) => [prefix + key, ...rest]);
}

function profileControl(key, label, config = {}, fallback = profile[key]) {
    const { type = 'text', options, readonly = false, getValue, required = false } = config;
    const value = getValue ? getValue() : fallback;
    const name = escapeText(key);
    if (type === 'checkbox') {
        const checked = value === true || value === 'Sí' || value === 'on';
        return `<label class="inline-check"><input type="checkbox" name="${name}"${checked ? ' checked' : ''}>${label}</label>`;
    }
    if (type === 'radio') {
        return `<div class="field-wide">${options.map(option =>
            `<label class="inline-check"><input type="radio" name="${name}" value="${escapeText(option)}"${value === option ? ' checked' : ''}>${option}</label>`).join('')}</div>`;
    }
    const control = options
        ? `<select name="${name}"${required ? ' required' : ''}><option value="">-- Seleccione --</option>
            ${options.map(option => `<option${value === option ? ' selected' : ''}>${escapeText(option)}</option>`).join('')}</select>`
        : `<input type="${type}" name="${name}" value="${escapeText(value)}"${readonly ? ' readonly class="readonly"' : ''}${required ? ' required' : ''}>`;
    return `<label>${label}${control}</label>`;
}

function formPanel(title, content) {
    return `<div class="form-panel">${title ? `<h3>${title}</h3>` : ''}${content}</div>`;
}

function profileRows(route) {
    if (Array.isArray(profile.records?.[route])) return profile.records[route];
    if (route === 'contacto') {
        return [
            { tipo: 'E-mail principal', contacto: profile.email || '' },
            ...(profile.telefono ? [{ tipo: 'Teléfono celular', contacto: profile.telefono }] : []),
        ];
    }
    if (route === 'estudios') return [{ nivel: 'Secundario', institucion: 'Instituto Ntra. Sra. del Rosario', titulo: 'Arte, Diseño y Comunicaciones' }];
    return [];
}

function profileList(route) {
    const { columns, add, empty } = profileLists[route];
    const records = profileRows(route);
    return `${records.length ? `<div class="table-wrap"><table class="profile-table">
        <thead><tr>${columns.map(([, label]) => `<th>${label}</th>`).join('')}<th>Acciones</th></tr></thead>
        <tbody>${records.map((record, index) => `<tr>${columns.map(([key]) => `<td>${escapeText(record[key] || 'Sin cargar')}</td>`).join('')}
            <td class="row-actions"><button class="button access-submit" data-profile-edit="${index}">Editar</button>
            ${route === 'contacto' && index === 0 ? '' : `<button class="button" data-profile-delete="${index}">Quitar</button>`}</td></tr>`).join('')}</tbody>
        </table></div>` : `<p class="notice page-notice">${empty}</p>`}
        <button class="button dark-button" data-profile-edit="nuevo">${add}</button>
        <div id="editor-perfil"></div>`;
}

function profileEntryEditor(route, index) {
    const record = profileRows(route)[index] || {};
    const { columns } = profileLists[route];
    document.querySelector('#editor-perfil').innerHTML = `<form id="entrada-perfil" data-index="${index}" data-route="${route}">
        ${formPanel(index === 'nuevo' ? 'Agregar registro' : 'Editar registro',
        `<div class="fields">${columns.map(([key, label]) => profileControl(key, label, { required: true }, record[key] ?? '')).join('')}</div>`)}
        <button class="button access-submit" type="submit">Guardar</button>
        <button class="button" type="button" data-profile-cancel>Cancelar</button></form>`;
    document.querySelector('#editor-perfil input')?.focus();
}

function saveProfileRows(route, entries) {
    const previous = profile.records;
    const previousMail = profile.email;
    profile.records = { ...profile.records, [route]: entries };
    if (route === 'contacto') profile.email = entries[0]?.contacto || '';
    if (!persist('portal-perfil', profile)) {
        profile.records = previous;
        profile.email = previousMail;
        document.querySelector('#guardado').textContent = 'El navegador no pudo guardar el cambio.';
        return;
    }
    render();
    document.querySelector('#guardado').textContent = 'Datos guardados.';
}

function profileScreen(route) {
    const section = profileTabs.find(([id]) => id === route)[1];
    const form = profileForms[route];
    const confirm = '<button class="button access-submit" type="button" data-profile-confirm>✓ Confirmar</button>';
    return `${heading('Mis datos personales', confirm)}<div class="personal-layout">
        <aside>
            <nav class="card personal-nav" aria-label="Secciones de datos personales">${profileTabs.map(([id, label]) => link(id, label, route)).join('')}</nav>
            <div class="form-panel personal-help"><p id="confirmacion"><strong>Última confirmación:</strong> ${escapeText(profile.confirmacion || '18/02/2025')}</p>
                <p>Los campos marcados con (*) son obligatorios.</p><p>Una vez que hayas actualizado tus datos, presioná el botón «Confirmar».</p></div>
        </aside>
        <section class="profile-content">
            ${profile.confirmacion ? '' : '<p class="notice page-notice">Tus datos no están vigentes. Si tenés algún dato para actualizar, modificalo. Presioná «Confirmar» para indicar que están actualizados.</p>'}
            <div class="section-heading"><h2>${section}</h2>${form ? '<button class="button access-submit" form="datos-form">Guardar</button>' : ''}</div>
            ${form ? `<form id="datos-form" data-route="${route}">
                ${route === 'personal' ? '<div class="profile-avatar" aria-hidden="true"><span class="person-icon"></span></div>' : ''}
                ${form.map(([label, fields], index) => formPanel(label,
                    (route === 'domicilio' && index === 1 ? '<button class="button access-submit" type="button" data-copy-address>Copiar domicilio del período de clases</button>' : '') +
                    `<div class="fields${['tecnologia', 'deportes', 'salud', 'discapacidad'].includes(route) ? ' single-fields' : ''}">${fields.map(args => profileControl(...args)).join('')}</div>`)).join('')}
                <div class="profile-form-actions"><button class="button access-submit">Guardar</button></div>
            </form>` : profileList(route)}
            <p id="guardado" role="status"></p>
        </section></div>`;
}

function settingsScreen() {
    const settings = profile.settings || {};
    return `${heading('Configuración', '<button class="button access-submit" form="config-form">Guardar</button>')}
        <form id="config-form" class="split settings-layout">
            <div>
                ${formPanel('Notificaciones', `<div class="fields single-fields">
                    ${profileControl('email', 'E-mail', { type: 'email' }, profile.email || '')}
                    ${profileControl('avisos', 'Deseo recibir notificaciones vía email de los anuncios recibidos', { type: 'checkbox' }, settings.avisos ?? true)}
                    </div>`)}
                ${formPanel('Perfil de acceso por defecto', `<div class="fields single-fields">
                    ${profileControl('perfil', 'Seleccione perfil de acceso por defecto', { options: ['Alumno', 'Cursos'] }, settings.perfil || 'Alumno')}
                    </div>`)}
                ${formPanel('Propuesta de ingreso por defecto', `<div class="fields single-fields">
                    <label>Seleccione la propuesta de ingreso por defecto<select name="propuesta">${proposalOptions(settings.propuesta || programId)}</select></label></div>`)}
            </div>
            <div>${formPanel('Cambiar contraseña', `<div class="fields single-fields">
                ${['Contraseña actual', 'Nueva contraseña', 'Confirmar contraseña'].map(label => `<label>${label}<input type="password" disabled></label>`).join('')}
                <p class="muted">La contraseña del acceso local es fija.</p></div>`)}</div>
        </form><p id="guardado" role="status"></p>`;
}

const surveyHistory = [
    ['ECYT 2024/2', 'LABORATORIO DE COMPUTACIÓN II (MA-1C50052)', 'CATÉDRA B', '2025-02-17'],
    ['ECYT 2024 / 1', 'ELECTRICIDAD Y MAGNETISMO (MA-1C20071)', 'C-TI03 - TN1', '2024-07-29'],
    ['ECYT 2024 / 1', 'MATEMÁTICA I (MA-1C10071)', 'C-TI01-N', '2024-07-29'],
    ['ECYT 2024 / 1', 'LABORATORIO DE COMPUTACIÓN I (MA-1C50051)', 'C-TI02', '2024-07-16'],
];

function surveyedTable(records) {
    if (!records.length) return '<p class="notice page-notice">No hay encuestas para los filtros seleccionados.</p>';
    return `<div class="table-wrap"><table class="survey-table"><thead><tr>
        <th>Encuesta</th><th>Descripción</th><th>Fecha respuesta</th><th>¿Es anónima?</th><th>Acciones</th>
        </tr></thead><tbody>${records.map(record => {
            const [name, subject, commission, date] = record;
            return `<tr><td>${name}</td><td>${subject} - Comisión: ${commission}</td><td>${dateLabel(date)}</td><td>Sí</td>
                <td><button class="button primary" data-survey="${surveyHistory.indexOf(record)}">Ver</button></td></tr>`;
        }).join('')}</tbody></table></div>`;
}

function surveysScreen(route) {
    if (route === 'encuestas-pendientes') return heading('Encuestas pendientes') +
        '<p class="notice page-notice">No existen Encuestas Pendientes por responder.</p>';
    return heading('Encuestas respondidas', '<button class="button" form="encuestas-form">Buscar</button>') +
        `<details class="module survey-filters" open><summary class="module-header">Filtro</summary><form id="encuestas-form">
            <label>Respondió por la Actividad<select name="actividad"><option value="">-- Todas --</option>
                ${surveyHistory.map(([, activity]) => `<option>${activity}</option>`).join('')}</select></label>
            <label>Respondió por el Docente<input name="docente" placeholder="-- Todos --"></label>
            <div class="fields"><label>Fecha desde<input name="desde" type="date"></label>
                <label>Fecha hasta<input name="hasta" type="date"></label></div>
            <button class="button" type="reset">Limpiar filtros</button>
        </form></details><div id="encuestas-tabla">${surveyedTable(surveyHistory)}</div>`;
}

function showDetail(title, content) {
    document.querySelector('#detalle-contenido').innerHTML = `<h2 id="titulo-dialogo">${title}</h2>${content}`;
    dialog.setAttribute('aria-labelledby', 'titulo-dialogo');
    dialog.showModal();
}

function procedureScreen(route) {
    const requestButton = '<button class="button access-submit" data-form-request>Nueva solicitud</button>';
    if (route === 'orientacion') {
        return heading('Orientación') + '<p class="notice page-notice">No hay información sobre orientaciones</p>' +
            `<div class="section-heading"><h2>Listado de solicitudes</h2>${requestButton}</div>
            <details class="module" open><summary class="module-header">Solicitudes históricas</summary>
                ${localRequestList(route, 'No hay solicitudes para mostrar.')}</details>`;
    }
    if (route === 'certificacion' || route === 'constancias') {
        const title = route === 'certificacion' ? 'Listado de solicitudes de certificaciones' : 'Solicitar Constancias y Certificados';
        return heading(title, requestButton) + localRequestList(route, 'No hay solicitudes para mostrar');
    }
    if (route === 'preinscripcion') return heading('Preinscripción a Propuestas') +
        `<div class="personal-layout"><aside>${formPanel('Preinscripciones', '<p>Con esta operación podés consultar las propuestas formativas disponibles para preinscribirte.</p>')}</aside>
        <section>${localRequestList(route, 'No se registran preinscripciones.')}
        <button class="button dark-button" data-form-request>Elegir propuesta</button></section></div>`;
    const status = {
        optativa: ['Reasignación de Optativas', 'El plan de estudios no tiene optativas compartidas entre genéricas.'],
        becas: ['Convocatorias a Becas', 'No hay convocatorias a becas cargadas.'],
        diploma: ['Descargar Analítico y Diploma Digital', 'No es posible descargar el documento, por favor intenta más tarde.'],
        ingreso: ['Requisitos de ingreso', 'No posees requisitos de ingreso'],
    };
    if (route !== 'boleto') {
        const [title, message] = status[route];
        return heading(title) + `<p class="notice page-notice${route === 'diploma' ? ' error-notice' : ''}">${message}</p>`;
    }
    const details = [
        ['Apellido y nombre', `${identity.apellido.toUpperCase()}, ${identity.nombre.toUpperCase()}`],
        ['Tipo de documento', 'Documento Nacional de Identidad (DNI)'],
        ['Número de documento', accessUser],
        ['Correo electrónico', profile.email || 'Sin cargar'],
    ];
    return heading('Beneficio de Boleto Estudiantil') +
        `<p class="notice info-notice page-notice"><strong>¡Atención!</strong> Antes de realizar el trámite, verificá que tus datos sean correctos.</p>
        <div class="table-wrap"><table class="procedure-table"><tbody>${details.map(([label, value]) =>
            `<tr><th scope="row">${label}</th><td>${escapeText(value)}${label === 'Correo electrónico' ? '<a class="edit-email" href="#contacto">Editar</a>' : ''}</td></tr>`).join('')}
        </tbody></table></div>
        ${formPanel('Iniciá tu Trámite', `<p>Para iniciar el trámite del beneficio, necesitás una tarjeta SUBE registrada a tu DNI.</p>
            <form id="boleto-form">
                <label class="inline-check"><input type="checkbox" id="boleto-comprobado">Confirmo que revisé mis datos para el Boleto Estudiantil.</label>
                <button class="button access-submit wide-button" id="boleto-inicio" disabled>Iniciar Trámite de Boleto Estudiantil</button>
                <p class="muted" id="boleto-estado" role="status"></p>
            </form>`)}
        <details class="module"><summary class="module-header">Historial de solicitudes</summary>
        <p class="notice page-notice">No hay solicitudes para mostrar.</p></details>`;
}

function proposalOptions(selected) {
    return Object.entries(proposals).map(([id, label]) =>
        `<option value="${id}"${id === selected ? ' selected' : ''}>${escapeText(label)}</option>`
    ).join('');
}

function localRequestList(route, empty) {
    const records = readState('portal-solicitudes-' + route, []);
    return records.length
        ? `<ul class="request-list">${records.map(record => `<li>${escapeText(record)} <span class="muted">Borrador local</span></li>`).join('')}</ul>`
        : `<p class="notice page-notice">${empty}</p>`;
}

function openLocalRequest(route) {
    const isProposal = route === 'preinscripcion';
    showDetail(isProposal ? 'Elegir propuesta' : 'Nueva solicitud',
        `<form id="solicitud-form" data-route="${route}">
            <p class="muted">Se guarda como borrador en este navegador.</p>
            ${isProposal ? `<label>Propuesta<select name="detalle" required>${Object.values(proposals)
                .map(title => `<option>${escapeText(title)}</option>`).join('')}</select></label>`
                : '<label>Motivo<input name="detalle" required></label>'}
            <p><button class="button access-submit">Guardar borrador</button></p><p id="solicitud-estado" role="status"></p>
        </form>`);
}

function handleSectionButton(button) {
    const route = location.hash.slice(1);
    const { profileEdit, profileDelete, profileCancel, profileConfirm, copyAddress, survey, formRequest } = button.dataset;
    if (profileEdit !== undefined) {
        profileEntryEditor(route, profileEdit);
    } else if (profileDelete !== undefined) {
        if (window.confirm('¿Querés quitar este registro?')) {
            const entries = [...profileRows(route)];
            entries.splice(Number(profileDelete), 1);
            saveProfileRows(route, entries);
        }
    } else if (profileCancel !== undefined) {
        document.querySelector('#editor-perfil').innerHTML = '';
    } else if (copyAddress !== undefined) {
        const form = document.querySelector('#datos-form');
        addressFields('origen-').forEach(([key]) => {
            form.elements.namedItem(key).value = form.elements.namedItem(key.slice(7)).value;
        });
    } else if (profileConfirm !== undefined) {
        const previous = profile.confirmacion;
        profile.confirmacion = new Intl.DateTimeFormat('es-AR', { dateStyle: 'short' }).format(new Date());
        if (persist('portal-perfil', profile)) {
            render();
            document.querySelector('#guardado').textContent = 'Datos confirmados.';
        } else {
            profile.confirmacion = previous;
            document.querySelector('#guardado').textContent = 'El navegador no pudo guardar la confirmación.';
        }
    } else if (survey !== undefined) {
        const [name, activity, commission, date] = surveyHistory[Number(survey)];
        showDetail(name, `<p>${activity}</p><p>Comisión: ${commission}</p><p>Fecha de respuesta: ${dateLabel(date)}</p>
            <p>Encuesta anónima. No hay respuestas individuales cargadas.</p>`);
    } else if (formRequest !== undefined) {
        openLocalRequest(route);
    } else {
        return false;
    }
    return true;
}

function handleSectionSubmit(event) {
    const form = event.target;
    const supported = ['datos-form', 'entrada-perfil', 'config-form', 'encuestas-form', 'boleto-form'];
    if (!supported.includes(form.id)) return;
    event.preventDefault();
    const values = new FormData(form);
    if (form.id === 'datos-form') {
        const fields = profileForms[form.dataset.route].flatMap(([, items]) => items);
        const previous = { ...profile };
        for (const [key, , config] of fields) {
            if (config?.readonly) continue;
            profile[key] = config?.type === 'checkbox' ? values.has(key) : values.get(key) ?? '';
        }
        if (persist('portal-perfil', profile)) {
            document.querySelector('#guardado').textContent = 'Datos guardados en este navegador.';
        } else {
            Object.keys(profile).forEach(key => { if (!Object.hasOwn(previous, key)) delete profile[key]; });
            Object.assign(profile, previous);
            document.querySelector('#guardado').textContent = 'El navegador no pudo guardar los datos.';
        }
    } else if (form.id === 'entrada-perfil') {
        const { route, index } = form.dataset;
        const entries = [...profileRows(route)];
        const record = Object.fromEntries(values);
        if (route === 'contacto' && index === '0') record.tipo = 'E-mail principal';
        if (index === 'nuevo') entries.push(record);
        else entries[Number(index)] = record;
        saveProfileRows(route, entries);
    } else if (form.id === 'config-form') {
        const previousMail = profile.email;
        const previousSettings = profile.settings;
        const previousRecords = profile.records;
        profile.email = values.get('email');
        profile.settings = { avisos: values.has('avisos'), perfil: values.get('perfil'), propuesta: values.get('propuesta') };
        const contacts = profile.records?.contacto;
        if (contacts?.length) {
            profile.records = { ...profile.records, contacto: [{ ...contacts[0], contacto: profile.email }, ...contacts.slice(1)] };
        }
        const saved = persist('portal-perfil', profile);
        if (!saved) {
            profile.email = previousMail;
            profile.settings = previousSettings;
            profile.records = previousRecords;
        }
        document.querySelector('#guardado').textContent = saved ? 'Configuración guardada.' : 'El navegador no pudo guardar la configuración.';
    } else if (form.id === 'encuestas-form') {
        const activity = values.get('actividad');
        const teacher = values.get('docente').trim();
        const from = values.get('desde');
        const until = values.get('hasta');
        const matches = surveyHistory.filter(([, subject, , date]) =>
            (!activity || subject === activity) && !teacher && (!from || date >= from) && (!until || date <= until));
        document.querySelector('#encuestas-tabla').innerHTML = surveyedTable(matches);
    } else if (document.querySelector('#boleto-comprobado').checked) {
        document.querySelector('#boleto-estado').textContent = 'Esta vista local no envía solicitudes ni datos personales.';
    }
}

function handleRequestSubmit(event) {
    const form = event.target;
    if (form.id !== 'solicitud-form') return;
    event.preventDefault();
    const detail = new FormData(form).get('detalle').trim();
    if (!detail) return;
    const key = 'portal-solicitudes-' + form.dataset.route;
    if (persist(key, [...readState(key, []), detail])) {
        dialog.close();
        render();
        main.focus();
    } else {
        document.querySelector('#solicitud-estado').textContent = 'El navegador no pudo guardar el borrador.';
    }
}
