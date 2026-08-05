# URLs limpias (sin .html)

## Resultado
| Antes | Después |
|-------|---------|
| `/index.html` | `/inicio` |
| `/rangos.html` | `/rangos` |
| `/kits.html` | `/kits` |
| `/staff.html` | `/staff` |
| `/wiki/index.html` | `/wiki` |
| `/rangos/vip.html` | `/rangos/vip` |

## Requisitos del hosting

### Apache (cPanel, muchos VPS)
El archivo `.htaccess` ya está en la raíz del sitio. Solo asegúrate de que `mod_rewrite` esté activo.

### Nginx
Usa las reglas de `nginx-urls-limpias.conf` o:

```nginx
location / {
  try_files $uri $uri.html $uri/ =404;
}
rewrite ^/index\.html$ /inicio permanent;
rewrite ^/inicio/?$ /index.html last;
```

### Cloudflare Pages / Netlify
Sirve con el archivo `_redirects` incluido.

## Nota
Los enlaces internos del menú y del pie ya apuntan a rutas sin `.html`.
Si alguien entra a `/rangos.html`, el servidor lo redirige a `/rangos`.
