/* ==========================================
   BA — PORTAFOLIO PROFESIONAL
   JavaScript V1.2.0
   ========================================== */

'use strict';

/* ==========================================
   01. INFORMACIÓN DE PROYECTOS
   ========================================== */

/* BA — Expedientes profesionales: contenido y galería */
/* BA — Expedientes profesionales: contenido y galería */
/* BA — Expedientes profesionales: contenido y galería */
const data = [
 {title:'Fundación MSUD Chile', type:'Práctica profesional · 2026', color:'#68e4f4', desc:'Desarrollé el sitio web institucional desde cero durante mi práctica profesional, con el objetivo de facilitar el acceso a información y herramientas digitales para las familias.', tasks:['Páginas públicas y organización de contenidos.','Panel administrativo, autenticación y permisos.','Reglas de Firestore, pruebas y documentación.','Configuración DNS y despliegues en entornos diferenciados.'], learning:'Integración de servicios web, análisis de necesidades institucionales y control de accesos.', tech:['Astro','TypeScript','Firebase','Firestore','Cloudflare','Git'], note:'Capturas reales del sitio público · diciembre de 2026.', url:'https://msudchile.cl/', images:[['Inicio','msud/inicio'],['Familias','msud/familias'],['Recursos','msud/recursos'],['Calculadora web','msud/calculadora']]},
 {title:'Calculadora MSUD Android', type:'Práctica profesional · 2026', color:'#8aa9ff', desc:'Desarrollé una aplicación Android de apoyo al cálculo de leucina, con consulta de alimentos, cantidades y recetas. La aplicación fue instalada y probada en un dispositivo físico.', tasks:['Diseño de navegación e interfaz móvil.','Selección de alimentos y cálculo de cantidades.','Consulta de recetas y cálculo por ingrediente.','Compilación de APK, instalación y pruebas.'], learning:'Diseño de soluciones móviles, validación de flujos y pruebas en dispositivos reales.', tech:['Flutter','Dart','Android SDK','ADB'], note:'Capturas reales de una versión de desarrollo. Herramienta de apoyo; no sustituye indicaciones clínicas.', url:'https://msudchile.cl/recursos/', images:[['Recetario','android/recetario'],['Detalle de receta','android/receta'],['Cálculo por ingrediente','android/ingredientes']]},
 {title:'VAREKTA Bodega', type:'Proyecto académico grupal de título · 2026', color:'#b7a0ff', desc:'Sistema de gestión de inventario y punto de venta. Mi participación se centró en el módulo Bodega, con una base de datos SQLite local compartida con POS.', tasks:['Gestión de productos, stock e inventario cíclico.','Órdenes de compra, recepciones y transferencias.','Roles y permisos, documentación técnica y QA.','Verificación de alcances y registro de defectos.'], learning:'Lógica de negocio, arquitectura modular, integridad de datos y validación de software.', tech:['Python','PyQt6','SQLite','Git','QA'], note:'Reconstrucciones visuales generadas con IA del proyecto académico; datos ilustrativos, no capturas originales.', images:[['Dashboard','varekta/dashboard'],['Productos','varekta/productos'],['Órdenes de compra','varekta/compras'],['Inicio de sesión','varekta/login']]},
 {title:'Laboratorio SOC N1', type:'Proyecto personal · En construcción', color:'#ec8eda', desc:'Actualmente estoy construyendo un laboratorio SIEM para practicar la identificación de códigos e identificadores de alertas, analizar registros asociados, obtener evidencias y documentar investigaciones.', tasks:['Identificar alertas y comprender su origen.','Analizar eventos y registros asociados.','Recopilar y organizar evidencias.','Documentar hallazgos y practicar la respuesta inicial.'], learning:'Mi objetivo es desarrollar criterio técnico y prepararme para desempeñarme mejor frente a una alerta como futuro analista SOC N1.', tech:['SIEM (en aprendizaje)','Linux','Windows','SSH'], note:'Flujo conceptual de aprendizaje previsto. No representa un SIEM operativo ni experiencia laboral en un SOC.', images:[]}
];
const tabs = [...document.querySelectorAll('.folder')];
const dossier = document.querySelector('#dossier');
function select(i) {
 if (!data[i] || !dossier) return;
 tabs.forEach((tab,j)=>{tab.setAttribute('aria-selected',String(i===j));tab.tabIndex=i===j?0:-1;});
 const p=data[i]; dossier.setAttribute('aria-labelledby',`t${i}`); dossier.classList.add('ba-project'); dossier.dataset.project=String(i); dossier.style.setProperty('--project-accent',p.color);
 const gallery=p.images.length?`<figure class="ba-evidence"><a class="ba-evidence-main" target="_blank" rel="noopener" href="assets/proyectos/${p.images[0][1]}.webp"><img alt="${p.images[0][0]} — ${p.title}" src="assets/proyectos/${p.images[0][1]}${i===0?'-vista':''}.webp"></a><figcaption>${p.images[0][0]} · Abrir imagen ampliada ↗</figcaption><div class="ba-evidence-thumbs" aria-label="Galería">${p.images.map(([label,path],j)=>`<button type="button" data-photo="${j}" aria-pressed="${j===0}" title="${label}"><img loading="lazy" alt="" src="assets/proyectos/${path}${i===0?'-vista':''}.webp"><span>${label}</span></button>`).join('')}</div><small>${p.note}</small></figure>`:`<div class="ba-soc-flow"><span class="eyebrow">Flujo de análisis previsto</span>${['01 · Identificar alerta','02 · Analizar registros','03 · Recopilar evidencias','04 · Documentar hallazgos'].map(x=>`<div>${x}</div>`).join('')}<small>${p.note}</small></div>`;
 dossier.innerHTML=`<div class="ba-project-layout"><div class="ba-project-copy"><span class="eyebrow ba-project-type">EXPEDIENTE 0${i+1} / ${p.type}</span><h3>${p.title}</h3><p>${p.desc}</p><h4>${i===3?'Objetivos de práctica':'Mi participación'}</h4><ul>${p.tasks.map(x=>`<li>${x}</li>`).join('')}</ul><h4>${i===3?'Objetivo profesional':'Aprendizajes'}</h4><p>${p.learning}</p><h4>Herramientas utilizadas</h4><p class="ba-tool-level">${i===3?'Conocimiento básico · SIEM en aprendizaje':'Conocimiento básico'}</p><div class="tags">${p.tech.map(t=>`<span class="tag">${t}</span>`).join('')}</div>${p.url?`<a class="btn ba-project-link" href="${p.url}" target="_blank" rel="noopener noreferrer">${i===0?'Visitar sitio institucional':'Consultar aplicación'} ↗</a>`:''}</div>${gallery}</div>`;
 dossier.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{const [label,path]=p.images[Number(b.dataset.photo)];const link=dossier.querySelector('.ba-evidence-main');link.href=`assets/proyectos/${path}.webp`;const img=link.querySelector('img');img.src=`assets/proyectos/${path}${i===0?'-vista':''}.webp`;img.alt=`${label} — ${p.title}`;dossier.querySelector('figcaption').textContent=`${label} · Abrir imagen ampliada ↗`;dossier.querySelectorAll('[data-photo]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));}));
}


/* Selección mediante mouse o pantalla táctil */

tabs.forEach((tab, i) => {

    tab.addEventListener('click', () => {
        select(i);
    });

    /* Navegación mediante teclado */

    tab.addEventListener('keydown', event => {

        const keys = [
            'ArrowRight',
            'ArrowLeft',
            'Home',
            'End'
        ];

        if (!keys.includes(event.key)) return;

        event.preventDefault();

        let next;

        switch (event.key) {

            case 'Home':
                next = 0;
                break;

            case 'End':
                next = tabs.length - 1;
                break;

            case 'ArrowRight':
                next = (i + 1) % tabs.length;
                break;

            case 'ArrowLeft':
                next =
                    (i - 1 + tabs.length) %
                    tabs.length;
                break;
        }

        select(next);
        tabs[next].focus();
    });
});

/* Expediente inicial */

select(0);

/* ==========================================
   03. NAVEGACIÓN ACTIVA
   ========================================== */

const nav = [
    ...document.querySelectorAll('nav a')
];

const sections = [
    ...document.querySelectorAll(
        'main section[id], main header[id]'
    )
];

function activateNav(id) {

    nav.forEach(link => {

        const active = link.hash === `#${id}`;

        link.classList.toggle('active', active);

        if (active) {
            link.setAttribute(
                'aria-current',
                'location'
            );
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

/* Activación inmediata al tocar el menú */

nav.forEach(link => {

    link.addEventListener('click', () => {

        const id = link.hash.slice(1);

        activateNav(id);
    });
});

activateNav('inicio');

/* ==========================================
   04. BARRA DE PROGRESO DE LECTURA
   ========================================== */

const progress = document.createElement('div');

progress.className = 'ba-scroll-progress';

progress.setAttribute('aria-hidden', 'true');

document.body.appendChild(progress);

let scheduled = false;

function updateScroll() {

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percentage = documentHeight > 0
        ? Math.min(
            1,
            Math.max(
                0,
                window.scrollY / documentHeight
            )
        )
        : 0;

    progress.style.transform =
        `scaleX(${percentage})`;

    /* Detectar la sección visible */

    let current = 'inicio';

    const offset = window.innerHeight * 0.35;

    sections.forEach(section => {

        if (
            section.getBoundingClientRect().top
            <= offset
        ) {
            current = section.id;
        }
    });

    /* Detectar el final de la página */

    if (
        documentHeight > 0 &&
        window.scrollY >= documentHeight - 5 &&
        sections.length
    ) {
        current = sections[sections.length - 1].id;
    }

    activateNav(current);

    scheduled = false;
}

/* Optimización del evento scroll */

function scheduleScroll() {

    if (scheduled) return;

    scheduled = true;

    requestAnimationFrame(updateScroll);
}

window.addEventListener(
    'scroll',
    scheduleScroll,
    { passive: true }
);

window.addEventListener(
    'resize',
    scheduleScroll
);

window.addEventListener(
    'load',
    scheduleScroll
);

scheduleScroll();

/* Movimiento automático */
document.querySelector("#motion")?.remove();
document.documentElement.classList.remove("motion-off");

/* ==========================================
   06. ANIMACIONES AL DESPLAZARSE
   ========================================== */

function initReveal() {

    if (
        !('IntersectionObserver' in window)
    ) {
        return;
    }

    const elements = document.querySelectorAll(
        '.section h2, ' +
        '.section > p, ' +
        '.section .row, ' +
        '.section .tags, ' +
        '.section .folders, ' +
        '.section .buttons, ' +
        '.section .dossier'
    );

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.remove(
                    'ba-pending'
                );

                entry.target.classList.add(
                    'ba-visible'
                );

                observer.unobserve(entry.target);
            });

        },

        {
            threshold: 0.05
        }
    );

    elements.forEach(element => {

        element.classList.add('ba-reveal');

        const position =
            element.getBoundingClientRect();

        if (position.top > window.innerHeight) {

            element.classList.add('ba-pending');

            observer.observe(element);

        } else {

            element.classList.add('ba-visible');
        }

        /* Accesibilidad mediante teclado */

        element.addEventListener('focusin', () => {

            element.classList.remove('ba-pending');

            element.classList.add('ba-visible');

            observer.unobserve(element);
        });
    });
}

initReveal();

/* ==========================================
   FIN — BA MOTION V1.2.0
   ========================================== */
