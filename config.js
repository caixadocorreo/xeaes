/* Configuración da app. Edita só este ficheiro para conectar os datos reais.
   Mentres as ligazóns estean baleiras, a app usa os datos de exemplo (datos-exemplo.js). */
window.CONFIG = {
  titulo: "Xornadas de educación ambiental sen papel - 2027",
  subtitulo: "CIFP A Granxa · Ponteareas",

  /* Ligazóns CSV publicadas de cada pestana da folla de Google (ver LEEME.md) */
  urls: {
    participantes: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSD_6SkMc84XibFEUpCJLTUQgrjOnNP-tU1geXpbCesyfZuk5HuZw3mfgF_PPEAbwTuh3CttZf-jDp6/pub?gid=1289611420&single=true&output=csv",   // columnas: codigo, grupo
    programa: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSD_6SkMc84XibFEUpCJLTUQgrjOnNP-tU1geXpbCesyfZuk5HuZw3mfgF_PPEAbwTuh3CttZf-jDp6/pub?gid=112816416&single=true&output=csv",        // columnas: data, inicio, fin, tipo, titulo, lugar, descricion
    obradoiros: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSD_6SkMc84XibFEUpCJLTUQgrjOnNP-tU1geXpbCesyfZuk5HuZw3mfgF_PPEAbwTuh3CttZf-jDp6/pub?gid=666509290&single=true&output=csv",      // columnas: id, nome, lugar, obxectivos, contidos, actividades
    info: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSD_6SkMc84XibFEUpCJLTUQgrjOnNP-tU1geXpbCesyfZuk5HuZw3mfgF_PPEAbwTuh3CttZf-jDp6/pub?gid=1776388399&single=true&output=csv",            // columnas: titulo, texto
    mural: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTXUim85OAMrw2VHSrGO6Xear6vBfBTtSHTcLtbP1xmc3yfLToCrui3KCpWDU4SLLovJ1fUAn9xlXK1/pub?gid=445540993&single=true&output=csv"            // pestana de respostas do formulario do mural (CSV publicado)
  },

  /* Formulario de Google que recibe as achegas do mural (ver LEEME.md) */
  formulario: {
  url: "https://docs.google.com/forms/d/e/1FAIpQLScwxe6GBKQu2q8uwWkoNqdiXDzUdgPb_xCQE0-ig61-9OgDOw/formResponse",
  campoGrupo: "entry.1607479251",
  campoTexto: "entry.1301501337"
},

  refrescoMuralSegundos: 30
};
