# App da actividade de educación ambiental sen papel (v1.15)

Aplicación web móbil (PWA) para as Xornadas de educación ambiental sen papel, CIFP A Granxa, 2027. Os datos veñen de follas de Google publicadas como CSV; a app non necesita servidor.

## 1. Ficheiros
Sube todos á raíz do repositorio. **Se falta algún dos logos ou das fontes, a imaxe ou o tipo de letra non aparece** (a app non mostra erro).

| Ficheiro | Para que serve |
|---|---|
| `index.html` | A app. Non hai que tocalo para cambiar datos. |
| `config.js` | Ligazóns aos datos reais e ao formulario do mural. **É o único ficheiro que edita a organización.** Non se sobrescribe ao actualizar. |
| `datos-exemplo.js` | Datos de proba, usados mentres `config.js` teña as ligazóns baleiras. |
| `sw.js`, `manifest.webmanifest`, `icono-192.png`, `icono-512.png`, `icono-maskable-512.png` | Permiten instalar a app e abrila sen cobertura. |
| `logo.svg` | Selo das xornadas (cabeceira e portada). |
| `logo-cfr.svg`, `logo-cfr-branco.svg` | Logo do CFR de Vigo: azul na portada, branco na cabeceira. O texto «CFR DE VIGO» está en trazos cunha letra parecida (Fira Sans Bold), non en Xunta Sans. |
| `logo-xunta.svg`, `logo-xacobeo.svg` | Logos do pé. |
| `XuntaSans-Regular.woff2`, `XuntaSans-Bold.woff2` | Tipo de letra da app. **Sobe os ficheiros tal como están, sen modificalos** (licenza CC BY-ND 4.0). |
| `qr-app.svg` | QR co enderezo da app (ver sección 8). |
| `admin.html` | Xerador de códigos e reparto en grupos (para a organización). |
| `folla-modelo.xlsx` | Modelo da folla de Google. Pode non incluír as filas reservadas máis recentes da sección 3; engádeas á man. |

## 2. Publicar en GitHub Pages
1. Crea un repositorio público e sube os ficheiros á raíz (sen datos persoais).
2. En *Settings → Pages*, elixe a rama `main` e a carpeta `/ (root)`.
3. A web queda en `https://USUARIO.github.io/REPOSITORIO/`. O QR actual apunta a `https://caixadocorreo.github.io/xeaes/`.
4. Cando subas unha versión nova, o móbil actualízase ao abrir a app con conexión. Se non o fai, pecha a app por completo e ábrea outra vez. A versión actual vese na última liña de Info.

## 3. Datos na folla de Google
1. Sube `folla-modelo.xlsx` a Drive e ábreo como folla de Google.
2. Pestanas e columnas (non cambies os nomes das cabeceiras):
   - `participantes`: `codigo`, `grupo` (só códigos, nunca nomes). Para a organización, `grupo` = `organizacion` (ver sección 5 bis).
   - `programa`: `data` (AAAA-MM-DD), `inicio`, `fin` (HH:MM), `tipo`, `titulo`, `lugar`, `descricion`, e opcionalmente `punto`.
     `tipo` = `rotacion` para as quendas dos obradoiros, `xeral` para o resto, `descanso` ou `pausa` para descansos.
     **Pon exactamente unha fila `rotacion` por quenda (5 en total), non unha por obradoiro.** A orde das quendas no tempo decide que obradoiro toca a cada grupo.
   - `obradoiros`: `id` (1 a 5), `nome`, `lugar`, `icona`, `punto`, `obxectivos`, `contidos`, `materiais`.
     En `materiais` pon un material por liña (Ctrl+Enter para cambiar de liña dentro da cela) co formato `Nome visible | https://ligazón`. Os PDF de Drive deben estar compartidos como «Calquera persoa coa ligazón». Se a cabeceira aínda é `actividades`, tamén funciona.
     `icona` admite: `estampacion`, `orientacion`, `patrimonio`, `plantas`, `xogo`. Se está baleira ou o nome non existe, móstrase o número do obradoiro.
     Se escribes varias liñas nunha cela, a app amósaas como lista.
   - `info`: `titulo`, `texto`.
3. Publica cada pestana: *Ficheiro → Compartir → Publicar na web*, elixe a pestana e o formato **CSV** (os nomes exactos do menú poden variar). Copia cada ligazón no campo correspondente de `config.js`.
4. Os cambios na folla poden tardar uns minutos en verse. Non podo confirmar canto; compróbao nunha proba. En Info hai un botón «Actualizar datos».

## 4. Filas reservadas da pestana `info`
As filas cuxo `titulo` empeza por `#` **non se amosan na app**; serven para configurala. Escribe o valor na columna `texto`. Formata esa cela como **texto simple**.

| Título da fila | Valor en `texto` | Efecto |
|---|---|---|
| `#acceso` | `pechado`, `aberto` (ou baleiro) ou unha data e hora | Controla se se pode entrar co código (ver abaixo). |
| `#grupos` | Nomes separados por punto e coma, do grupo 1 ao 5. Exemplo: `Árbores; Rochas; Mamíferos; Peixes; Vexetais` | Os grupos móstranse como «Grupo 3 · Mamíferos». Se non existe, só o número. |
| `#aviso` | Un texto breve | Cartel amarelo «Aviso da organización» arriba do Inicio. Baleiro ou sen fila: non se amosa. |
| `#mural` | A pregunta do momento | Aparece destacada enriba da caixa do mural. Baleiro ou sen fila: non se amosa. |
| `Subir fotos`, `Álbum de fotos` | Só a ligazón (`https://…`) | Tarxeta «Fotos das xornadas» no Mural. Non son filas reservadas con `#`, pero tampouco se amosan en Info. |

### `#acceso`
- `pechado`: ninguén pode entrar co código nin publicar no mural. Inicio e Mural avisan de que o acceso abrirá ao comezo; Programa, Obradoiros, Plano e Info seguen visibles. Quen xa tiña un código gardado deixa de usalo mentres estea pechado (non se borra).
- `aberto` ou baleiro: acceso normal.
- Unha data e hora: abre soa a esa hora. Escríbea como `2027-04-16 17:00`. Tamén se entenden `16/04/2027 17:00` e `16-04-2027 17:00`, con ou sen segundos. **Se o valor non se entende, o acceso queda pechado**, para que notes o erro de escritura. A hora lese na zona horaria do móbil.
- Non é seguridade real: os códigos están na folla publicada.

## 5. Códigos e grupos
Abre `admin.html`, xera os 50 códigos (ou pega os teus), copia o resultado e pégao na pestana `participantes`. Para un código tardío, usa a sección 3 do administrador ou engade unha fila á folla co grupo que teña menos persoas.

## 5 bis. Acceso da organización
Engade á pestana `participantes` os códigos da organización (por exemplo `ORG-01`, `ORG-02`, `ORG-03`) con `grupo` = `organizacion`. Quen entre con eles:
- **Entra aínda co acceso pechado.** No Inicio, o cartón «Acceso por código» ten un despregable «Acceso da organización» co formulario de código.
- Non pertence a ningún grupo: Programa mostra «Todo» e o despregable para ver o horario de calquera grupo; non ten «O meu horario».
- **Publica no mural como «Organización»** (o formulario recibe «Organización» na columna do grupo).
- Ve en Info o **Panel da organización**: estado do acceso (pechado, aberto ou canto falta), comprobacións da folla (participantes 50, 5 grupos de 10, 5 quendas `rotacion`, 5 obradoiros con lugar e punto, ligazóns da Aula virtual, formulario, mural e fotos) e atallos: actualizar datos, modo proba, proxección do mural e QR.
- Os códigos de organización non contan como participantes nin forman parte dos grupos.
- Non é seguridade real: o código está na folla publicada.

## 6. Mural
1. Crea un formulario de Google con dúas preguntas: `Grupo` e `Texto` (resposta curta e parágrafo).
2. Obtén a ligazón previamente cumprimentada (menú dos tres puntos) para ver os identificadores `entry.NNNN` de cada pregunta.
3. En `config.js`: `formulario.url` é a ligazón do formulario cambiando `viewform` por `formResponse`; `campoGrupo` e `campoTexto` son os `entry.NNNN` das dúas preguntas.
4. Na folla de respostas engade unha columna chamada `Agochar` (ou `Ocultar`): calquera marca nunha fila oculta esa achega no mural.
5. Publica a pestana de respostas como CSV e pon a ligazón en `urls.mural`.
6. Comproba que o formulario acepta respostas sen iniciar sesión: «Aceptando respostas» activado, sen «Recoller enderezos de correo» nin «Limitar a unha resposta», e sen restrición á organización. Proba a abrilo nunha xanela de incógnito: non debe pedir sesión. Se o pide, os envíos da app fallan sen avisar.

Que fai a app:
- Cada achega enviada gárdase tamén no móbil de quen a fai, para velo ao instante. Mentres non apareza na folla, ve a marca «Pendente de confirmar». Cando chega á folla (ou se a agochas con `Agochar`), a copia local descártase soa. Se unha marca non desaparece tras uns minutos, o envío probablemente fallou: revisa o formulario.
- O mural recárgase soo mentres está aberto (cada 30 segundos, ou o valor de `refrescoMuralSegundos` en `config.js`). Google pode tardar uns minutos en publicar as respostas.
- Baixo a caixa hai un aviso de privacidade fixo: «O mural é visible para todos os grupos. Non escribas datos persoais.»
- **Filtrar por grupo:** despregable con «Todas» e cada grupo. As achegas do teu grupo saen cunha barra azul e «O teu grupo».
- **Modo proxección:** botón que abre unha pantalla completa con letra grande, unha achega cada vez (cambia cada 9 segundos, con botóns ‹ ›). Esc ou «Pechar» sae. Amosa todas as achegas, sen aplicar o filtro. Convén probalo no proxector real.
- Os nomes dos grupos aplícanse ao amosar; o formulario segue recibindo «Grupo N».
- **Fotos das xornadas:** debaixo da caixa hai unha tarxeta con «Subir fotos» e «Ver o álbum» e o aviso «Ao subir fotos, comproba que as persoas que aparecen están de acordo.». Sae das filas `Subir fotos` e `Álbum de fotos` da pestana `info` (en `texto`, só a ligazón); se non existen, non se amosa. Esas filas non aparecen en Info. Vese sempre, aínda co acceso pechado. A ligazón de subida é un cartafol de Nextcloud con «Solicitud de archivo» (só subir): quen sube non ve as fotos dos demais, e as persoas con conta engaden ao álbum as que queiran amosar.
- Non se poden subir imaxes directamente ao mural.

## 7. Aula virtual (Moodle)
Na pestana `info` engade unha fila con `titulo` = `Aula virtual` e, en `texto`, **só a ligazón** ao curso (`https://…`). O texto da tarxeta é fixo («Accede coa túa conta da Aula virtual do CFR de Vigo. Tes matrícula activa neste curso.») e calquera outro texto da cela ignórase. Aparece como botón en Inicio e Info.

## 8. QR da aplicación e modo proba
- **QR:** en Info, «Compartir a aplicación» mostra o QR e botóns para abrilo a pantalla completa (`#/qr`) e copiar a ligazón. Na pantalla completa non se escribe o enderezo; só se pode copiar. O QR é un ficheiro fixo (`qr-app.svg`): **se cambia o enderezo da app, hai que rexeneralo**.
- **Modo proba:** en Info, toca cinco veces seguidas (en menos de 3 segundos) a liña da versión. Aparece un panel para simular unha hora (a das actividades do programa) e ver a app como calquera grupo, sen código. Só afecta a ese móbil e a esa sesión; o código real gardado non se toca. «Saír do modo proba» volve ao normal.
- Tamén se pode simular unha data engadindo `?simular=2027-04-16T17:30` ao final do enderezo.

## 9. Plano do recinto
O plano debuxa os edificios a partir dos datos do Catastro. Ábreo en Info > «Abrir o plano», ou engade `?plano=todos` ao enderezo e vai a `#/plano` para ver a lenda con todos os puntos.
- Puntos: 1 cruceiro, 2 salón de actos (1º andar), 3 WC, 4 comedor (planta baixa), 5 aulario, 6 camiño do oeste (aproximado), 7 punta do L alongado, 8 campo de deportes, 9 edificio en L.
- Nas pestanas `obradoiros` e `programa` engade a columna `punto` co número (1 a 9). Onde haxa número aparece «Ver no plano». Na pestana `programa` só se usa nas actividades comúns, non nas filas `rotacion`.
- Os nomes da lenda saen da columna `lugar` das filas que teñan `punto`. O WC e a zona de descanso con máquinas de café e auga van sempre na lista «Servizos».
- A forma e as portas dos edificios son esquemáticas e sen escala. Convén comprobar sobre o terreo as posicións.

## 10. Horario por grupo
- Inicio mostra «O meu horario de obradoiros».
- En Programa, o botón «O meu grupo» mostra o horario completo do grupo da persoa; «Todo» mostra o programa común. O despregable «Ver o horario doutro grupo» consulta calquera grupo en só lectura, sen cambiar o grupo propio. Só aparece co acceso aberto.

## 11. Fontes, licenzas e atribucións
- **Tipo de letra Xunta Sans**, Xunta de Galicia, licenza **CC BY-ND 4.0**: os ficheiros `.woff2` publícanse sen modificar e a atribución figura en Info > «Esta aplicación».
- **Edificios do plano:** Dirección Xeral do Catastro, datos obtidos o 29/11/2026. A cita (con data) figura baixo o plano e en Info. Segundo as condicións que nos indicaches, hai que citar a fonte e a data de obtención en calquera documento público. Non podo verificar outras condicións de reutilización; convén contrastalas na páxina do Catastro.
- Se se actualizan os datos do Catastro, cambia a data en `index.html`.

## 12. Privacidade
O repositorio e as follas publicadas son accesibles a quen teña a ligazón: non incluír nomes nin datos persoais. O mural é público para as persoas con acceso.
