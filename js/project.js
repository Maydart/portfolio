const projects = {
    1: { title: 'Animation Reel', role: 'Animator', category: 'Animation', tags: ['animation'], description: 'A compilation of my best animation work — from character animation to abstract motion pieces. Each sequence explores movement, timing, and emotion.' },
    2: { title: 'Motion Graphics', role: 'Motion Designer', category: 'Animation', tags: ['animation', 'editing'], description: 'Dynamic motion graphics created for various brands and personal projects. Combining typography, shapes, and rhythm to create impactful visuals.' },
    3: { title: 'Character Animation', role: 'Animator / Illustrator', category: 'Animation', tags: ['animation', 'illustration'], description: 'Hand-crafted character animations bringing unique personalities to life through expressive movement and storytelling.' },
    4: { title: 'Brand Identity', role: 'Graphic Designer', category: 'Graphic Design', tags: ['graphic design'], description: 'Complete brand identity design including logo, color palette, typography system, and brand guidelines for a modern tech startup.' },
    5: { title: 'Poster Series', role: 'Designer / Illustrator', category: 'Graphic Design', tags: ['graphic design', 'illustration'], description: 'A series of experimental posters blending illustration and graphic design, exploring themes of culture and technology.' },
    6: { title: 'Visual Identity', role: 'Graphic Designer', category: 'Graphic Design', tags: ['graphic design'], description: 'Visual identity system designed for a creative agency — from business cards to digital assets, every touchpoint tells a cohesive story.' },
    7: { title: 'Short Film Edit', role: 'Editor', category: 'Editing', tags: ['editing'], description: 'Editing and post-production for an independent short film. Focused on pacing, mood, and narrative flow to bring the director\'s vision to life.' },
    8: { title: 'Music Video', role: 'Editor / Animator', category: 'Editing', tags: ['editing', 'animation'], description: 'A music video combining live footage with animated overlays, creating a surreal visual experience that matches the energy of the track.' }
};

const params = new URLSearchParams(window.location.search);
const id = params.get('id') || 1;
const project = projects[id] || projects[1];

document.getElementById('project-title').textContent = project.title;
document.getElementById('project-role').textContent = project.role;
document.getElementById('project-category').textContent = project.category;
document.getElementById('project-description').textContent = project.description;
document.title = `${project.title} — Maya`;

const tagsContainer = document.getElementById('project-tags');
project.tags.forEach(tag => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = tag;
    tagsContainer.appendChild(span);
});

gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray('.media-item').forEach((item, i) => {
    gsap.from(item, {
        opacity: 0,
        y: 60,
        scale: 0.97,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        }
    });
});
