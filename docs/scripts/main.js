/* ==========================================
   BA — PORTAFOLIO PROFESIONAL
   JavaScript V1.2.0
   ========================================== */

'use strict';

/* ==========================================
   01. INFORMACIÓN DE PROYECTOS
   ========================================== */

const data = [
    [
        'Fundación MSUD Chile',
        'Práctica profesional · 2026',
        'Participación en el desarrollo de soluciones web y herramientas digitales institucionales, documentación y pruebas.',
        'Astro|JavaScript|Firebase',
        '⌘'
    ],
    [
        'Calculadora MSUD Android',
        'Práctica profesional · 2026',
        'Desarrollo de una aplicación Android para facilitar el cálculo de leucina, con apoyo de IA y pruebas en dispositivo.',
        'Kotlin|Android',
        '▯'
    ],
    [
        'VAREKTA',
        'Proyecto académico grupal',
        'Participación en el módulo Bodega, arquitectura, documentación técnica, verificación de alcances y registro de defectos.',
        'Python|PyQt6|SQLite',
        '◇'
    ],
    [
        'Laboratorio SOC N1',
        'Aprendizaje personal en curso',
        'Prácticas de fundamentos de seguridad, Linux, Windows y SSH. No representa experiencia laboral en un SOC.',
        'Linux|Windows|SSH',
        '◎'
    ]
];

/* ==========================================
   02. EXPEDIENTES INTERACTIVOS
   ========================================== */

const tabs = [
    ...document.querySelectorAll('.folder')
];

const dossier = document.querySelector('#dossier');

function select(i) {

    if (!data[i] || !dossier) return;

    tabs.forEach((tab, j) => {
        tab.setAttribute(
            'aria-selected',
            String(i === j)
        );

        tab.tabIndex = i === j ? 0 : -1;
    });

    const p = data[i];

    dossier.setAttribute(
        'aria-labelledby',
        `t${i}`
    );

    dossier.innerHTML = `
        <div class="split">

            <div>

                <span class="eyebrow">
                    EXPEDIENTE 0${i + 1} / ${p[1]}
                </span>

                <h3>${p[0]}</h3>

                <p>${p[2]}</p>

                <div class="tags">
                    ${p[3]
                        .split('|')
                        .map(technology =>
                            `<span class="tag">
                                ${technology}
                            </span>`
                        )
                        .join('')}
                </div>

                <p style="font-size:12px">
                    Galería de evidencias: pendiente
                    de incorporar capturas auténticas.
                </p>

            </div>

            <div class="symbol" aria-hidden="true">
                ${p[4]}
            </div>

        </div>
    `;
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

/* ==========================================
   05. CONTROL DE MOVIMIENTO
   ========================================== */

const motionButton =
    document.querySelector('#motion');

const motionPreference = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
);

const root = document.documentElement;

let manualMotionOff = false;

/* Recuperar preferencia del usuario */

try {
    manualMotionOff =
        localStorage.getItem('ba-motion-off')
        === 'true';
} catch {
    manualMotionOff = false;
}

function isMotionReduced() {

    return (
        manualMotionOff ||
        motionPreference.matches
    );
}

function updateMotionControl() {

    const reduced = isMotionReduced();

    root.classList.toggle(
        'motion-off',
        reduced
    );

    if (motionButton) {

        motionButton.setAttribute(
            'aria-pressed',
            String(reduced)
        );

        motionButton.disabled =
            motionPreference.matches;

        motionButton.textContent =
            motionPreference.matches
                ? 'Movimiento reducido por el sistema'
                : reduced
                    ? 'Restaurar movimiento'
                    : 'Reducir movimiento';
    }

    if (reduced) {

        document
            .querySelectorAll('.ba-pending')
            .forEach(element => {

                element.classList.remove(
                    'ba-pending'
                );

                element.classList.add(
                    'ba-visible'
                );
            });
    }
}

if (motionButton) {

    motionButton.addEventListener('click', () => {

        manualMotionOff = !manualMotionOff;

        try {
            localStorage.setItem(
                'ba-motion-off',
                String(manualMotionOff)
            );
        } catch {
            // La página funciona sin almacenamiento.
        }

        updateMotionControl();
    });
}

/* Respetar la configuración del dispositivo */

if (motionPreference.addEventListener) {

    motionPreference.addEventListener(
        'change',
        updateMotionControl
    );

} else if (motionPreference.addListener) {

    motionPreference.addListener(
        updateMotionControl
    );
}

updateMotionControl();

/* ==========================================
   06. ANIMACIONES AL DESPLAZARSE
   ========================================== */

function initReveal() {

    if (
        isMotionReduced() ||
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
