# FullGame: landing page (Astro + Caddy)

Sitio estático: Astro genera HTML/CSS en `dist/`. No usa PHP ni servidor de aplicaciones; Caddy solo sirve los archivos.
`dist/` no se guarda en Git: se genera con `npm run build` o la descargas de GitHub (ver sección 4).

## 1. Editar contenido (opcional)
- `src/config.ts`: teléfono, WhatsApp, mapa y los textos de las secciones (por qué, cómo funciona, equipos).
- `src/pages/index.astro`: textos. `src/styles/global.css`: colores y estilos.

Para recompilar (requiere Node 22.23.4 o superior):

    npm install
    npm run build      # genera dist/
    npm run dev        # vista previa local en http://localhost:4321

## 2. Contenedor Caddy en RouterOS 7
Ajusta `disk1` al nombre de tu disco/USB (`/disk print`) y `WAN` a tu lista de interfaces.

    /system/device-mode/update container=yes          # confirma con el botón/reinicio en 5 min
    /interface/veth add name=veth-web address=172.17.0.2/24 gateway=172.17.0.1
    /ip/address add address=172.17.0.1/24 interface=veth-web
    /ip/firewall/nat add chain=srcnat action=masquerade src-address=172.17.0.0/24 out-interface-list=WAN
    /ip/firewall/nat add chain=dstnat action=dst-nat protocol=tcp dst-port=80 in-interface-list=WAN to-addresses=172.17.0.2 to-ports=80
    /container/mounts add name=web-site src=/disk1/web/site dst=/srv
    /container/mounts add name=web-conf src=/disk1/web/conf dst=/etc/caddy
    /container/config set registry-url=https://registry-1.docker.io tmpdir=disk1/pull
    /container add remote-image=caddy:2-alpine interface=veth-web root-dir=disk1/containers/caddy mounts=web-site,web-conf start-on-boot=yes logging=yes
    /container start 0

Antes de iniciar, sube los archivos al router (Winbox > Files, WinSCP o FTP):
- Contenido de `dist/` (compilado o descargado de GitHub) → `/disk1/web/site/`
- `Caddyfile` → `/disk1/web/conf/Caddyfile`

Si tu firewall bloquea el tráfico reenviado, permite `forward` hacia `172.17.0.2` en el puerto 80.

## 3. Actualizar la página
Recompila, reemplaza el contenido de `/disk1/web/site/` y listo: no hace falta reiniciar el contenedor.
Solo si cambias el `Caddyfile`: `/container stop 0` y `/container start 0`.

## HTTPS
Con dominio propio, en el `Caddyfile` cambia `:80` por tu dominio y quita `auto_https off`; reenvía también el puerto 443 al contenedor.

## 4. Trabajar desde GitHub
Primera subida (crea antes un repositorio vacío en GitHub, sin README):

    git init -b main
    git add .
    git commit -m "Landing FullGame"
    git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
    git push -u origin main

Cada push a `main` ejecuta `.github/workflows/build.yml`, que compila el sitio y guarda `dist/` como artefacto (Actions > ejecución > `fullgame-dist`).
Para publicar una versión lista para subir al router:

    git tag v1.0.0
    git push origin v1.0.0

Eso crea un Release con `dist.zip` y el `Caddyfile` adjuntos. Descomprime `dist.zip` en `/disk1/web/site/`.
