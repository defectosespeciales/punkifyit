# Punkify-it

Convierte cualquier texto (hasta 40 caracteres, letras y números) en un título de estilo punk y lo descarga como PNG transparente.

Funciona por completo en el navegador, con JavaScript y sin dependencias. No guarda nada en ningún servidor.

## Letras

Las letras son [Free Punk Letters](https://indieground.net/product/free-punk-letters/), de Indieground, y **no se incluyen en este repositorio**. Están sujetas a su [Freebies License](https://indieground.net/licenses/freebies-license/). La app las carga desde la dirección indicada en `LETTERS_URL`, en `punkify.js`.

## Uso

Sirve la carpeta desde cualquier alojamiento web estático.

Si la app está en un dominio distinto al de las letras, el servidor de las letras debe permitirlo con CORS. En Apache, con `mod_headers`, en el `.htaccess` de la carpeta de las letras:

```apache
Header set Access-Control-Allow-Origin "*"
```

## Licencia

© DFX 2026. Todos los derechos reservados. Consulta [LICENSE](LICENSE). Las letras pertenecen a Indieground y conservan su propia licencia.
