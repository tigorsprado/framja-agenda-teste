export const environment = {
    production: false,
    logotipoFramja: "assets/img/logomarca-framja.png",
    firebase: {
      apiKey: "AIzaSyD5NhGeKRG1XPcniAX59H1rB5Xvpi98z7Y",
      authDomain: "framja-homol.firebaseapp.com",
      databaseURL: "https://framja-homol-default-rtdb.firebaseio.com",
      projectId: "framja-homol",
      storageBucket: "framja-homol.appspot.com",
      messagingSenderId: "1088979545286",
      appId: "1:1088979545286:web:43fba704ba92ad6c743bc7",    
      urlAuth: "https://www.googleapis.com/identitytoolkit/v3/relyingparty",
    }, 
    recaptcha: {
      siteKey: '6LdlKV4qAAAAAAjjS3qycE1J0UJIDhzFSyY1466o'  
    },
    baseUrlApi:  "https://framja-homol-default-rtdb.firebaseio.com",
    auth: {
      email: "aplicacao@framja.app.br",
      password: "QtG@K387#b"
    },
    emailPattern: /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    storage: {
      agendaCliente: "agendaCliente",
      agendaEstouCientePolitica: "agendaEstouCientePolitica",
      agendaTokenAuth: "agendaTokenAuth",
      agendaExpiraToken: "agendaExpiraToken",
      agendaRefreshTokenAuth: "agendaRefreshTokenAuth"
    }
};