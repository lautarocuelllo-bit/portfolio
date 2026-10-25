export const CONTACT = {
  email: 'lautarocuelllo@gmail.com',
  instagram: 'https://www.instagram.com/lauty._.cuello/',
  studio: 'https://genesiscodestudio.com/',
  studioInstagram: 'https://www.instagram.com/genesiscodestudio/',
  github: 'https://github.com/lautarocuelllo-bit',
}

export interface Project {
  title: string
  description: string
  image: string
  url: string
  stack: string[]
  status?: string
  kind?: string
}

export const PRODUCTS: Project[] = [
  {
    title: 'Genesis Stock',
    description:
      'Stock y punto de venta para comercios: ventas con lector de código de barras o cámara, caja, fiado, reportes y carga de facturas con IA.',
    image: 'stock',
    url: 'https://stock.genesiscodestudio.com/',
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Zustand', 'Radix UI'],
    status: 'En producción',
  },
  {
    title: 'Pronto',
    description:
      'Delivery para el Valle de Uco, con paneles para cliente, local, repartidor y administración. Una sola base de código para web, Android e iOS.',
    image: 'pronto',
    url: 'https://demopronto.genesiscodestudio.com/',
    stack: ['React Native', 'Expo Router', 'TypeScript', 'Zustand'],
    status: 'En desarrollo',
  },
  {
    title: 'My Gym Progress',
    description:
      'Registro de entrenamientos con historial, gráficos de evolución, amigos y ranking. También como APK para Android.',
    image: 'gym-progress',
    url: 'https://my-progress.genesiscodestudio.com/',
    stack: ['React', 'TypeScript', 'Tailwind', 'Recharts', 'Capacitor'],
    status: 'Completado',
  },
]

export const CLIENTS: Project[] = [
  {
    title: 'Black Tech',
    kind: 'E-commerce y panel de administración',
    description:
      'Tienda con dos rubros, checkout que arma el pedido en WhatsApp y panel para stock, cupones y ventas en mostrador.',
    image: 'blacktech',
    url: 'https://tiendablacktech.com/',
    stack: ['React', 'TypeScript', 'Vite', 'Supabase'],
  },
  {
    title: 'Santa Burger',
    kind: 'Landing gastronómica',
    description: 'Menú con imágenes y promociones, pensado para pedir desde el celular.',
    image: 'santaburger',
    url: 'https://santaburger.com.ar/',
    stack: ['React', 'JavaScript', 'CSS'],
  },
  {
    title: 'Unidad de Vigilancia Privada',
    kind: 'Sitio corporativo',
    description: 'Presentación de servicios y formulario de contacto para una empresa de seguridad.',
    image: 'unidad-vigilancia-privada',
    url: 'https://unidadvigilanciaprivada.com/',
    stack: ['React', 'JavaScript', 'CSS'],
  },
  {
    title: 'Unidad Chipiquera',
    kind: 'Sitio comunitario',
    description:
      'Prevención de emergencias: protocolos, mochila interactiva, mapa de zonas seguras y panel privado de firmas.',
    image: 'chipiquera',
    url: 'https://unidadchipiquera.genesiscodestudio.com/',
    stack: ['React', 'Vite', 'PocketBase', 'Google Maps'],
  },
]

export const STACK: { group: string; items: string[] }[] = [
  { group: 'Base', items: ['React', 'TypeScript', 'JavaScript', 'HTML y CSS', 'Tailwind CSS'] },
  { group: 'Ecosistema', items: ['Vite', 'React Router', 'Zustand', 'Radix UI', 'Motion', 'Recharts'] },
  { group: 'Mobile', items: ['React Native', 'Expo', 'Capacitor'] },
  { group: 'Junto al front', items: ['Supabase', 'Node.js', 'Git', 'Vercel y Netlify', 'Figma'] },
]

export const img = (name: string) => ({
  src: `/proyectos/${name}-720.webp`,
  srcSet: `/proyectos/${name}-720.webp 720w, /proyectos/${name}.webp 1200w`,
})
