# App da actividade de educación ambiental sen papel (prototipo v0.1)

## Ficheiros
- `index.html`: a app (non hai que tocalo para cambiar datos).
- `config.js`: ligazóns aos datos reais e ao formulario do mural. **É o único ficheiro que se edita.**
- `datos-exemplo.js`: datos de proba. Úsanse mentres `config.js` teña as ligazóns baleiras.
- `admin.html`: xerador de códigos e reparto en grupos (para a organización).
- `sw.js`, `manifest.webmanifest`, `icono-192.png`, `icono-512.png`: permiten instalala e abrila sen cobertura.
- `folla-modelo.xlsx`: modelo da folla de Google coas pestanas e cabeceiras correctas.
- Opcional: `logo.svg` (logotipo da actividade; aparece na cabeceira se existe).

## 1. Publicar en GitHub Pages
1. Crea un repositorio público e sube estes ficheiros á raíz (sen datos persoais).
2. En *Settings → Pages*, elixe a rama `main` e a carpeta `/ (root)`.
3. A web quedará en `https://USUARIO.github.io/REPOSITORIO/`. Esa é a ligazón para o QR.

## 2. Datos na folla de Google
1. Sube `folla-modelo.xlsx` a Drive e ábreo como folla de Google.
2. Pestanas e columnas (non cambies os nomes das cabeceiras):
   - `participantes`: `codigo`, `grupo` (só códigos, nunca nomes).
   - `programa`: `data` (AAAA-MM-DD), `inicio`, `fin` (HH:MM), `tipo`, `titulo`, `lugar`, `descricion`.
     `tipo` = `rotacion` para as quendas dos obradoiros, `xeral` para o resto, `pausa` para descansos.
     A orde das quendas `rotacion` no tempo é a que decide que obradoiro toca a cada grupo.
   - `obradoiros`: `id` (1 a 5), `nome`, `lugar`, `icona`, `obxectivos`, `contidos`, `materiais`.
     En `materiais` pon un material por liña (Ctrl+Enter para cambiar de liña dentro da cela) co formato `Nome visible | https://ligazón`. Os PDF de Drive deben estar compartidos como «Calquera persoa coa ligazón». Se a cabeceira aínda é `actividades`, tamén funciona.
     `icona` admite: `estampacion`, `orientacion`, `patrimonio`, `plantas`, `xogo`. Se está baleira ou o nome non existe, móstrase o número do obradoiro.
     Se escribes varias liñas nunha cela, a app amósaas como lista.
   - `info`: `titulo`, `texto`.
3. Publica cada pestana: *Ficheiro → Compartir → Publicar na web*, elixe a pestana e o formato
   **CSV** (os nomes exactos do menú poden variar). Copia cada ligazón no campo correspondente de `config.js`.
4. Os cambios na folla poden tardar uns minutos en verse. Non podo confirmar canto; compróbao nunha proba.

## 3. Códigos e grupos
Abre `admin.html`, xera os 50 códigos (ou pega os teus), copia o resultado e pégao na pestana `participantes`.
Para un código tardío, usa a sección 3 do administrador ou engade unha fila á folla co grupo que teña menos persoas.

## 4. Mural (só texto)
1. Crea un formulario de Google con dúas preguntas: `Grupo` e `Texto` (resposta curta e parágrafo).
2. Obtén a ligazón previamente cumprimentada (menú dos tres puntos) para ver os identificadores `entry.NNNN` de cada pregunta.
3. En `config.js`: `formulario.url` é a ligazón do formulario cambiando `viewform` por `formResponse`;
   `campoGrupo` e `campoTexto` son os `entry.NNNN` das dúas preguntas.
4. Na folla de respostas engade unha columna chamada `Agochar`: calquera marca nunha fila oculta esa achega no mural.
5. Publica a pestana de respostas como CSV e pon a ligazón en `urls.mural`.

## Probas
Engade `?simular=2026-12-04T17:30` ao final da ligazón para ver a app como se fose esa data e hora.

## Privacidade
O repositorio e as follas publicadas son accesibles a quen teña a ligazón: non incluír nomes nin datos persoais.


## Aula virtual (Moodle)
Na pestana `info` engade unha fila con `titulo` = `Aula virtual` e, en `texto`, a ligazón ao curso (https://…). Se despois da ligazón escribes máis texto, ese texto substitúe a nota por defecto. Aparece como botón en Inicio e Info.

## Plano do recinto
O plano debuxa os edificios reais a partir dos datos do Catastro (Fonte: Dirección Xeral do Catastro). Ábreo en Info > «Abrir o plano», ou engade `?plano=todos` ao enderezo e vai a `#/plano` para ver a lenda cos puntos.
Puntos: 1 cruceiro, 2 salón de actos (1º andar), 3 WC, 4 comedor (planta baixa), 5 aulario, 6 camiño do oeste (aproximado), 7 punta do L alongado, 8 campo de deportes, 9 edificio en L.
- Nas pestanas `obradoiros` e `programa` engade unha columna `punto` co número (1 a 9). Onde haxa número aparece «Ver no plano».
- Os nomes da lenda saen da columna `lugar` das filas que teñan `punto`.

## Filas reservadas da pestana `info` (v1.2)
As filas cuxo `titulo` empeza por `#` non se amosan na app; serven para configurala.

- `#acceso` (texto): `pechado` (ninguén pode entrar con código), `aberto` (ou baleiro) ou unha data e hora, por exemplo `2027-04-16 17:00` (abre soa a esa hora). Mentres está pechado, Inicio e Mural avisan de que o acceso abrirá ao comezo; Programa, Obradoiros, Plano e Info seguen visibles. Non é seguridade real: os códigos están na folla publicada.
- `#grupos` (texto): nomes separados por punto e coma, en orde do grupo 1 ao 5. Exemplo: `Árbores; Rochas; Mamíferos; Peixes; Vexetais`. Se non existe a fila, só se amosa o número.

## Horario doutro grupo
En Programa, o despregable «Ver o horario doutro grupo» permite consultar o horario de calquera grupo (só lectura; non cambia o grupo da persoa). Aparece cando o acceso está aberto.

## Servizos no plano
Baixo o plano hai unha lista fixa de servizos (WC no punto 3 e zona de descanso con máquinas de café e auga).

### Formato da data en `#acceso`
Formata a cela do texto de `#acceso` como **texto simple** (Formato → Número → Texto simple) e escribe a data como `2027-04-16 17:00`. Tamén se entenden `16/04/2027 17:00` e `16-04-2027 17:00` (con ou sen segundos). Se o valor non se entende, o acceso queda **pechado**; así notarás o erro de escritura. Fila baleira ou `aberto` deixa o acceso aberto. A hora lese na zona horaria do móbil.
