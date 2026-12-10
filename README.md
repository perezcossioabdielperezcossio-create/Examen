# Examen · Despliegue de una página React

Página de demostración de un gimnasio con React y Vite. Docker compila la página y Nginx sirve los archivos estáticos.

## Ingeniería del despliegue

- `dev` construye la imagen, levanta el contenedor con Docker Compose y ejecuta una prueba HTTP sobre la página y el JavaScript compilado.
- `main` pasa la misma prueba, publica la imagen en Docker Hub con el SHA del commit y actualiza la VM en OCI mediante SSH y Docker Compose.
- En **Actions → Examen CI/CD → Summary** aparecen el resultado del despliegue, la IP pública y la URL de la página verificada.

## Prueba local

Con Docker, Docker Compose y Node.js 24, ejecuta desde PowerShell:

```powershell
docker build --tag examen:local .
$env:HTTP_PORT = '8080'
docker compose up -d
npm test
docker compose down
```

Para desarrollar sin Docker, ejecuta `npm ci` y `npm run dev`.

## Configurar OCI y GitHub

Usa una VM OCI Ubuntu x86-64 con IPv4 pública, Docker Engine y Docker Compose. El usuario de despliegue debe poder ejecutar `docker compose` y escribir en su directorio personal. Deja disponible el puerto 80 para la página y permite que el runner autorizado de GitHub llegue por SSH al puerto 22. Obtén y verifica la clave de host de la VM por un canal de confianza antes de configurar SSH en GitHub.

Crea un repositorio **público** para la imagen en Docker Hub. En GitHub, crea el entorno `production` para la rama `main` y agrega estos valores.

| Tipo | Nombre | Valor |
| --- | --- | --- |
| Variable | `DOCKERHUB_IMAGE` | Ruta de la imagen, por ejemplo `tuusuario/examen` |
| Variable | `DOCKERHUB_USERNAME` | Usuario de Docker Hub |
| Variable | `OCI_PUBLIC_IP` | IPv4 pública de la VM |
| Variable opcional | `OCI_SSH_USER` | Usuario SSH, por defecto `ubuntu` |
| Secreto | `DOCKERHUB_TOKEN` | Token de Docker Hub con permiso de escritura |
| Secreto | `OCI_SSH_KEY` | Clave privada del usuario de despliegue sin contraseña |
| Secreto | `OCI_SSH_KNOWN_HOSTS` | Entrada verificada de `known_hosts` para la IPv4 de la VM |

Cada push a `main` activa el despliegue. Tras configurar el entorno también puedes iniciarlo desde **Actions → Examen CI/CD → Run workflow**, seleccionando `main`.
