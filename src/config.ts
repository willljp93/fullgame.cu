// Edita aquí los datos y textos: se reflejan en toda la página.
export const site = {
  name: 'FullGame',
  whatsapp: '5354168771', // solo dígitos, con código de país
  phone: '+53 5 4168771',
  mapsUrl: 'https://www.google.com/maps/search/21.742090,+-82.752843,',
  mapEmbed: 'https://maps.google.com/maps?q=21.742090,-82.752843&z=15&output=embed',
};

export const why = [
  ['Gratis para la comunidad', 'No se cobra por conectarse. La red existe para que todos tengan acceso.'],
  ['Pensada para jugar', 'Rutas cortas y poca saturación para mantener un ping bajo en juegos en línea.'],
  ['Equipos profesionales', 'MikroTik y Ubiquiti, los mismos equipos que usan los proveedores de internet inalámbrico.'],
  ['Atención directa', 'Si algo falla, lo reportas por WhatsApp y se atiende directamente.'],
  ['Una red para todo', 'Juegos, estudio, videollamadas y series en la misma conexión.'],
  ['Puede crecer', 'Se pueden añadir nuevos puntos y antenas para llegar a más zonas.'],
];

export const steps = [
  ['Las ondas llevan los datos', 'El Wi-Fi envía internet por ondas de radio, en bandas de 2.4 GHz y 5 GHz, sin cables entre la antena y tu casa.'],
  ['Un nodo central', 'Un router MikroTik administra la red: decide por dónde viaja cada conexión y reparte el ancho de banda.'],
  ['Antenas que enlazan', 'Radios Ubiquiti apuntan a los puntos de la zona y forman enlaces directos entre ellos.'],
  ['Tu casa se conecta', 'Una antena como la NanoStation M2 recibe la señal y la lleva a tu router o a tus dispositivos.'],
];

export const gear = [
  ['MikroTik', 'Routers con RouterOS', 'Administran la red: enrutamiento, control de tráfico y reparto de conexiones.'],
  ['Ubiquiti (UBNT)', 'Radios airMAX', 'Forman los enlaces entre puntos y distribuyen la señal por la zona.'],
  ['NanoStation M2', 'Antena y radio en uno', 'Equipo de 2.4 GHz con antena integrada. Se instala en el techo o en un poste, apuntando al nodo.'],
];
